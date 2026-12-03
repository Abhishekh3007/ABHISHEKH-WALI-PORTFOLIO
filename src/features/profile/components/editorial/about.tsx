import { ArrowUpRightIcon } from "lucide-react";

import { Markdown } from "@/components/markdown";

import { TECH_STACK } from "../../data/tech-stack";
import { USER } from "../../data/user";
import { SectionHeading } from "./section-heading";

const toolGroups = [
  { label: "Languages", categories: ["Language"] },
  {
    label: "Interfaces & services",
    categories: ["Framework", "Library", "Runtime Environment"],
  },
  { label: "Data & infrastructure", categories: ["Database", "Cloud"] },
  { label: "Delivery & intelligence", categories: ["DevOps", "AI & LLM"] },
];

export function About() {
  return (
    <section id="about" className="folio-section site-width">
      <SectionHeading number="02" title="The person behind the work" />
      <div className="about-layout">
        <aside className="about-aside">
          <p className="folio-label">Based in</p>
          <p>{USER.address}</p>
          <span className="folio-label">{USER.pronouns}</span>
          <a className="action-link" href="/vcard" download>
            Save my contact <ArrowUpRightIcon size={16} aria-hidden="true" />
          </a>
        </aside>
        <div className="about-copy">
          <p className="statement">
            From the interface
            <br />
            to the infrastructure.
          </p>
          <p>
            I’m a software engineer working across full-stack applications, AI
            integrations, and automation. I care about the details people
            see—and the systems they don’t.
          </p>
          <p>
            My work has taken me from medical image analysis and database
            optimization at ArkaCreatos to building systems and guiding
            engineering students at Dlithe.
          </p>
          <details className="build-notes">
            <summary>
              More about my work<span aria-hidden="true">+</span>
            </summary>
            <div className="editorial-prose">
              <Markdown>{USER.about}</Markdown>
            </div>
          </details>
        </div>
      </div>
      <div id="stack" className="toolkit">
        <div className="toolkit-heading">
          <h3>Tools of the trade</h3>
          <p className="folio-label">Chosen for the problem</p>
        </div>
        {toolGroups.map((group) => (
          <div key={group.label} className="tool-row">
            <h4>{group.label}</h4>
            <ul>
              {TECH_STACK.filter((tool) =>
                tool.categories.some((category) =>
                  group.categories.includes(category)
                )
              ).map((tool) => (
                <li key={tool.key}>
                  <a href={tool.href} target="_blank" rel="noopener noreferrer">
                    {tool.title}
                    <ArrowUpRightIcon size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
