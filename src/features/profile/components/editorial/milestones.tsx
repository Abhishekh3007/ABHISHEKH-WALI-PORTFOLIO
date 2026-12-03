import { Markdown } from "@/components/markdown";

import { AWARDS } from "../../data/awards";
import { SectionHeading } from "./section-heading";

export function Milestones() {
  return (
    <section id="awards" className="folio-section site-width">
      <SectionHeading
        number="05"
        title="Along the way"
        note="Milestones & recognition"
      />
      <div className="milestone-list">
        {[...AWARDS]
          .sort((a, b) => {
            const asNumber = (date: string) => {
              const [year, month] = date.split("-").map(Number);
              return year * 12 + month;
            };
            return asNumber(b.date) - asNumber(a.date);
          })
          .map((award) => (
            <details key={award.id} className="milestone">
              <summary>
                <span className="folio-label">
                  {award.date
                    .split("-")
                    .reverse()
                    .map((value) => value.padStart(2, "0"))
                    .join(".")}
                </span>
                <h3>{award.title}</h3>
                <span className="milestone-type">{award.prize}</span>
                <span className="detail-indicator" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="editorial-prose">
                <Markdown>{award.description ?? ""}</Markdown>
              </div>
            </details>
          ))}
      </div>
    </section>
  );
}
