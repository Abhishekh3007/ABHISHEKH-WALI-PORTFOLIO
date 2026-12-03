import { createPortfolioImage } from "@/lib/portfolio-og";

export async function GET(request: Request) {
  return createPortfolioImage(new URL(request.url).searchParams.get("title"));
}
