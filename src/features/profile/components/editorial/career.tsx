import { Markdown } from "@/components/markdown";

import { EXPERIENCES } from "../../data/experiences";
import { SectionHeading } from "./section-heading";

export function Career() {
  return (
    <section id="experience" className="folio-section site-width">
      <SectionHeading
        number="03"
        title="Learning by building"
        note="Experience & education"
      />
      <div className="career-list">
        {EXPERIENCES.map((experience) => (
          <div key={experience.id} className="career-company">
            <p className="career-company-name">{experience.companyName}</p>
            <div>
              {experience.positions.map((position) => (
                <details
                  key={position.id}
                  className="career-position"
                  open={position.isExpanded}
                >
                  <summary>
                    <span className="folio-label career-date">
                      {position.employmentPeriod.start} —{" "}
                      {position.employmentPeriod.end ?? "Present"}
                    </span>
                    <span className="career-title">
                      {position.title}
                      <span>{position.employmentType ?? "Education"}</span>
                    </span>
                    <span className="detail-indicator" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="career-content">
                    <div className="editorial-prose">
                      <Markdown>{position.description ?? ""}</Markdown>
                    </div>
                    <ul className="skill-list">
                      {position.skills?.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
