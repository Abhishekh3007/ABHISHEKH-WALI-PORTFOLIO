import { NextResponse } from "next/server";

import {
  ApyhubExtractError,
  extractPdfText,
  getPdfUploadIssue,
  MAX_PDF_SIZE_BYTES,
  type PdfUploadIssue,
} from "@/lib/apyhub-pdf";

const MAX_PDF_SIZE_MB = MAX_PDF_SIZE_BYTES / (1024 * 1024);

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPLOAD_ISSUE_MESSAGES: Record<PdfUploadIssue, string> = {
  empty: "The uploaded PDF is empty.",
  "too-large": `PDF must be ${MAX_PDF_SIZE_MB} MB or smaller.`,
  "not-pdf": "Only PDF files are supported.",
};

const UPLOAD_ISSUE_STATUS: Record<PdfUploadIssue, number> = {
  empty: 400,
  "too-large": 413,
  "not-pdf": 415,
};

/**
 * Extracts the text layer of an uploaded PDF with ApyHub.
 * Requires the server-only APY_TOKEN environment variable.
 */
export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (!contentType.toLowerCase().includes("multipart/form-data")) {
    return errorResponse(
      'Send the PDF as multipart/form-data in a "file" field.',
      415
    );
  }

  let form: FormData;

  try {
    form = await request.formData();
  } catch {
    return errorResponse("Could not read the uploaded file.", 400);
  }

  const file = form.get("file");

  if (!(file instanceof File)) {
    return errorResponse('A PDF is required in the "file" field.', 400);
  }

  const issue = await getPdfUploadIssue(file);

  if (issue) {
    return errorResponse(
      UPLOAD_ISSUE_MESSAGES[issue],
      UPLOAD_ISSUE_STATUS[issue]
    );
  }

  try {
    const text = await extractPdfText(file);

    return NextResponse.json({ text });
  } catch (error) {
    if (error instanceof ApyhubExtractError) {
      if (error.reason === "not-configured") {
        return errorResponse(error.message, 503);
      }

      if (error.reason === "no-text") {
        return errorResponse(error.message, 422);
      }

      return errorResponse(error.message, 502);
    }

    console.error("Unexpected PDF text extraction error", error);

    return errorResponse("Could not extract text from this PDF.", 500);
  }
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}