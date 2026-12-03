const APYHUB_EXTRACT_TEXT_URL =
  "https://api.eu.apyhub.com/apyhub/extract-text-from-pdf/file";

const APYHUB_TIMEOUT_MS = 30_000;

const PDF_HEADER = "%PDF-";

export const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024;

export const MAX_EXTRACTED_CHARS = 1_000_000;

export type PdfUploadIssue = "empty" | "too-large" | "not-pdf";

export type ApyhubExtractFailure = "not-configured" | "upstream" | "no-text";

export class ApyhubExtractError extends Error {
  readonly reason: ApyhubExtractFailure;
  readonly upstreamStatus: number | null;

  constructor(
    reason: ApyhubExtractFailure,
    message: string,
    upstreamStatus: number | null = null
  ) {
    super(message);
    this.name = "ApyhubExtractError";
    this.reason = reason;
    this.upstreamStatus = upstreamStatus;
  }
}

/**
 * Returns the reason an uploaded file cannot be sent to ApyHub, or null when
 * it looks like a non-empty PDF within the size limit.
 */
export async function getPdfUploadIssue(
  file: File
): Promise<PdfUploadIssue | null> {
  if (file.size === 0) {
    return "empty";
  }

  if (file.size > MAX_PDF_SIZE_BYTES) {
    return "too-large";
  }

  const header = new Uint8Array(await file.slice(0, 1024).arrayBuffer());
  if (!hasPdfHeader(header)) {
    return "not-pdf";
  }

  return null;
}

/**
 * Extracts the text layer of a PDF through ApyHub's file endpoint.
 * Throws `ApyhubExtractError` when the PDF has no text layer (scanned
 * documents are not OCRed) or when ApyHub fails. The returned text is
 * untrusted upstream content: control characters are stripped, whitespace is
 * normalised and the length is capped.
 */
export async function extractPdfText(file: File): Promise<string> {
  const token = process.env.APY_TOKEN?.trim();

  if (!token) {
    throw new ApyhubExtractError(
      "not-configured",
      "PDF text extraction is not configured. Set APY_TOKEN."
    );
  }

  const body = new FormData();
  body.set("file", file, file.name || "document.pdf");

  let response: Response;

  try {
    response = await fetch(APYHUB_EXTRACT_TEXT_URL, {
      method: "POST",
      headers: {
        "apy-token": token,
        accept: "application/json",
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(APYHUB_TIMEOUT_MS),
    });
  } catch {
    throw new ApyhubExtractError(
      "upstream",
      "Could not reach ApyHub. Try again in a moment."
    );
  }

  if (!response.ok) {
    // Upstream error bodies are untrusted and not surfaced to the client.
    console.error("ApyHub PDF extraction failed", {
      status: response.status,
    });

    throw new ApyhubExtractError(
      "upstream",
      "ApyHub could not extract text from this PDF.",
      response.status
    );
  }

  const payload: unknown = await response.json().catch(() => null);
  const data =
    typeof payload === "object" && payload !== null && "data" in payload
      ? (payload as { data: unknown }).data
      : undefined;

  if (typeof data !== "string") {
    throw new ApyhubExtractError(
      "upstream",
      "ApyHub returned an unexpected response."
    );
  }

  const text = normalizeExtractedText(data);

  if (!text) {
    throw new ApyhubExtractError(
      "no-text",
      "No text layer found. Scanned PDFs need a separate OCR service."
    );
  }

  return text;
}

function normalizeExtractedText(raw: string): string {
  return raw
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, MAX_EXTRACTED_CHARS);
}

function hasPdfHeader(bytes: Uint8Array): boolean {
  const header = Array.from(PDF_HEADER, (char) => char.charCodeAt(0));
  const limit = bytes.length - header.length;

  for (let start = 0; start <= limit; start++) {
    let matches = true;

    for (let offset = 0; offset < header.length; offset++) {
      if (bytes[start + offset] !== header[offset]) {
        matches = false;
        break;
      }
    }

    if (matches) {
      return true;
    }
  }

  return false;
}