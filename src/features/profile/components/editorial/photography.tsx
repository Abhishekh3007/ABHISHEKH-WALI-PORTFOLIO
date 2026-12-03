import { ArrowUpRightIcon } from "lucide-react";

import { SectionHeading } from "./section-heading";

export function Photography() {
  return (
    <section id="beyond-code" className="photography-section">
      <div className="site-width">
        <SectionHeading
          number="04"
          title="Beyond the screen"
          note="Photography & visual storytelling"
        />
        <div className="photography-layout">
          <div className="photography-copy">
            <h3>
              Same curiosity.
              <br />
              Different lens.
            </h3>
            <p>
              Photography gives me a way to slow down, notice small details, and
              turn ordinary moments into stories.
            </p>
            <p>
              On abhi.pov, I explore nature, light, architecture, culture,
              spirituality, and everyday life through photographs and short
              cinematic videos.
            </p>
            <a
              className="action-link"
              href="https://www.instagram.com/abhi.pov_30/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore @abhi.pov_30{" "}
              <ArrowUpRightIcon size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="viewfinder">
            <div className="viewfinder-top folio-label">
              <span>An ongoing observation</span>
              <span>AW / POV</span>
            </div>
            <p className="photography-wordmark" aria-label="abhi.pov">
              abhi<span>.</span>
              <br />
              pov
            </p>
            <div className="viewfinder-bottom">
              <p>
                <strong>Almost 1m</strong>
                <span>views on Instagram</span>
              </p>
              <span className="viewfinder-cross" aria-hidden="true">
                +
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
