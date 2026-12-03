import { ArrowUpIcon, ArrowUpRightIcon } from "lucide-react";

import { SOURCE_CODE_GITHUB_URL } from "@/config/site";

import { BrandContextMenu } from "./brand-context-menu";

export function SiteFooter() {
  return (
    <footer className="site-width portfolio-footer">
      <BrandContextMenu>
        <span className="footer-signature">
          Abhishek Wali<span className="accent-text">.</span>
        </span>
      </BrandContextMenu>
      <p className="folio-label">
        Built with intention
        <br />
        Next.js · TypeScript · Tailwind CSS
      </p>
      <div>
        <a
          href={SOURCE_CODE_GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Source code <ArrowUpRightIcon size={14} aria-hidden="true" />
        </a>
        <a href="#main-content">
          Back to top <ArrowUpIcon size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
