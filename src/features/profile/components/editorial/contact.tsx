import { ArrowUpRightIcon } from "lucide-react";

import { SOCIAL_LINKS } from "../../data/social-links";
import { ContactActions } from "./contact-actions";

export function Contact() {
  return (
    <section id="contact" className="contact-section site-width">
      <div className="contact-topline folio-label">
        <span>06 / Start a conversation</span>
        <span>Belgaum, India ↗ Everywhere</span>
      </div>
      <h2>
        Good things start
        <br />
        with a conversation<span className="accent-text">.</span>
      </h2>
      <div className="contact-bottom">
        <div>
          <p>Have a role, a project, or a different perspective?</p>
          <ContactActions />
        </div>
        <div className="contact-socials">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.title}: ${link.description}`}
            >
              {link.title}
              <ArrowUpRightIcon size={14} aria-hidden="true" />
            </a>
          ))}
          <a href="/vcard" download>
            Save contact
            <ArrowUpRightIcon size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
