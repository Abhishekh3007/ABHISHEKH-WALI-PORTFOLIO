import { ArrowUpRightIcon } from "lucide-react";
import { Suspense } from "react";

import { GITHUB_USERNAME } from "@/config/site";

import { getGitHubContributions } from "../../data/github-contributions";

async function ActivityCalendar() {
  const data = await getGitHubContributions();
  if (!data.length)
    return (
      <div className="activity-unavailable">
        <p>Contributions are temporarily unavailable.</p>
        <a
          className="action-link"
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View activity on GitHub{" "}
          <ArrowUpRightIcon size={14} aria-hidden="true" />
        </a>
      </div>
    );
  const total = data.reduce((sum, day) => sum + day.count, 0);
  const offset = new Date(`${data[0].date}T00:00:00Z`).getUTCDay();
  return (
    <figure>
      <div
        className="activity-scroll"
        tabIndex={0}
        role="region"
        aria-label="GitHub contributions calendar, scroll horizontally to explore"
      >
        <div
          className="activity-grid"
          role="img"
          aria-label={`${total.toLocaleString("en")} contributions from ${data[0].date} to ${data.at(-1)?.date}`}
        >
          {Array.from({ length: offset }, (_, index) => (
            <span key={`offset-${index}`} />
          ))}
          {data.map((day) => (
            <span
              key={day.date}
              className="activity-cell"
              data-level={day.level}
              title={`${day.date}: ${day.count} contributions`}
            />
          ))}
        </div>
      </div>
      <figcaption className="activity-caption">
        <span>
          {total.toLocaleString("en")} contributions{" "}
          <span className="muted-text">/ past year</span>
        </span>
        <span className="activity-legend folio-label" aria-hidden="true">
          Less <i data-level="0" />
          <i data-level="1" />
          <i data-level="2" />
          <i data-level="3" />
          <i data-level="4" /> More
        </span>
      </figcaption>
    </figure>
  );
}

export function Activity() {
  return (
    <section
      className="activity-section site-width"
      aria-labelledby="activity-title"
    >
      <div className="activity-heading">
        <div>
          <span className="folio-label">In practice</span>
          <h2 id="activity-title">A habit of building</h2>
        </div>
        <a
          className="action-link"
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub activity <ArrowUpRightIcon size={16} aria-hidden="true" />
        </a>
      </div>
      <Suspense
        fallback={
          <div className="activity-loading" role="status">
            Loading contributions…
          </div>
        }
      >
        <ActivityCalendar />
      </Suspense>
    </section>
  );
}
