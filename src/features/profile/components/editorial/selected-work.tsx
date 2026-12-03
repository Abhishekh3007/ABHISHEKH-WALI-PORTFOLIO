import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitPullRequestIcon,
  ScanLineIcon,
  SproutIcon,
} from "lucide-react";

import { Markdown } from "@/components/markdown";
import { UTM_PARAMS } from "@/config/site";
import { addQueryParams } from "@/utils/url";

import { PROJECT_STORIES } from "../../data/project-stories";
import { PROJECTS } from "../../data/projects";
import { ProjectExplorer } from "./project-explorer";
import { SectionHeading } from "./section-heading";

export function SelectedWork() {
  return (
    <section id="projects" className="folio-section site-width">
      <SectionHeading
        number="01"
        title="Ideas, made real"
        note="Selected work / 2025–2026"
      />
      <ProjectExplorer
        items={PROJECTS.map((project) => ({
          id: project.id,
          name: PROJECT_STORIES[project.id].name,
          category: PROJECT_STORIES[project.id].category,
        }))}
      >
        {PROJECTS.map((project, index) => {
          const story = PROJECT_STORIES[project.id];
          const Icon = [GitPullRequestIcon, ScanLineIcon, SproutIcon][index];
          return (
            <div key={project.id} className="project-story">
              <div className="system-drawing">
                <div className="drawing-caption folio-label">
                  <span>{story.name} / System sketch</span>
                  <span>
                    {project.period.start} — {project.period.end ?? "Present"}
                  </span>
                </div>
                <div className="drawing-symbol" aria-hidden="true">
                  <Icon size={48} strokeWidth={1} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <ol
                  className="system-flow"
                  aria-label={`${story.name} workflow`}
                >
                  {story.flow.map((step, stepIndex) => (
                    <li key={step}>
                      <span className="flow-step">
                        {step}
                        <span>{story.flowNotes[stepIndex]}</span>
                      </span>
                      {stepIndex < 2 && (
                        <ArrowRightIcon
                          size={20}
                          strokeWidth={1}
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  ))}
                </ol>
                <div className="drawing-footer folio-label">
                  <span>{story.category}</span>
                  <span>Input → Process → Outcome</span>
                </div>
              </div>
              <div className="project-story-copy">
                <h3>{story.headline}</h3>
                <p>{story.summary}</p>
                <ul
                  className="skill-list"
                  aria-label={`${story.name} technologies`}
                >
                  {project.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a
                    className="action-link"
                    href={addQueryParams(project.link, UTM_PARAMS)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.id === "smartdine"
                      ? "Visit SmartDine"
                      : project.id === "codeclarity"
                        ? "View repository"
                        : "Explore on GitHub"}
                    <ArrowUpRightIcon size={16} aria-hidden="true" />
                  </a>
                </div>
                <details className="build-notes">
                  <summary>
                    Read build notes<span aria-hidden="true">+</span>
                  </summary>
                  <div className="editorial-prose">
                    <Markdown>{project.description ?? ""}</Markdown>
                  </div>
                </details>
              </div>
            </div>
          );
        })}
      </ProjectExplorer>
    </section>
  );
}
