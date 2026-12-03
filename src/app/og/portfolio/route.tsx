import { createPortfolioImage } from "@/lib/portfolio-og";

export const dynamic = "force-static";
export async function GET() {
  return createPortfolioImage();
}
