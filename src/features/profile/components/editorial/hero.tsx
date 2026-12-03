import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";

import { USER } from "../../data/user";
import { LocalTime } from "./local-time";

export function Hero() {
  return (
    <section className="hero site-width" aria-labelledby="hero-name">
      <div className="hero-topline folio-label">
        <span>Software engineer / Visual storyteller</span>
        <span className="hero-location">
          Belgaum, India <LocalTime />
        </span>
      </div>
      <div className="hero-composition">
        <div className="hero-copy">
          <h1 id="hero-name">
            Abhishek
            <br />
            <span>
              Wali<span className="accent-text">.</span>
            </span>
          </h1>
          <div className="hero-intro">
            <span className="folio-label side-note">
              A little logic.
              <br />A different lens.
            </span>
            <div>
              <p>
                I build full-stack systems.
                <br />
                And notice the details.
              </p>
              <div className="hero-actions">
                <a className="action-link action-primary" href="#projects">
                  Explore my work <ArrowDownIcon size={16} aria-hidden="true" />
                </a>
                <a className="action-link" href="#contact">
                  Let’s talk <ArrowUpRightIcon size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-image">
            <Image
              src={USER.avatar}
              alt="Illustrated portrait of Abhishek Wali among trees"
              fill
              priority
              sizes="(max-width: 640px) 90vw, (max-width: 1000px) 40vw, 420px"
            />
            <span className="portrait-corner corner-top" aria-hidden="true" />
            <span
              className="portrait-corner corner-bottom"
              aria-hidden="true"
            />
            <span className="portrait-reference folio-label" aria-hidden="true">
              AW / 01
            </span>
          </div>
          <figcaption>
            <span>Engineering, with a point of view</span>
            <span className="folio-label">Fig. 01</span>
          </figcaption>
        </figure>
      </div>
      <div className="hero-bottom">
        <p>
          React & Node.js <span>/</span> Databases <span>/</span> AI
          integrations
        </p>
        <a href="#projects" className="folio-label">
          Selected work below <ArrowDownIcon size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
