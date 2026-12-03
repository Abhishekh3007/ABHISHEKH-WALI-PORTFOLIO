"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { useRef, useState } from "react";

export function ProjectExplorer({
  items,
  children,
}: {
  items: { id: string; name: string; category: string }[];
  children: React.ReactNode[];
}) {
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div className="project-explorer">
      <noscript>
        <style>{`.project-panels [hidden] { display: block !important; margin-top: 32px; } .project-index { display: none !important; } .project-explorer { display: block !important; }`}</style>
      </noscript>
      <div
        className="project-index"
        role="tablist"
        aria-label="Select a project"
      >
        {items.map((item, index) => (
          <button
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-controls={`project-${item.id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            key={item.id}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              let next = index;
              if (["ArrowDown", "ArrowRight"].includes(event.key))
                next = (index + 1) % items.length;
              else if (["ArrowUp", "ArrowLeft"].includes(event.key))
                next = (index - 1 + items.length) % items.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = items.length - 1;
              else return;
              event.preventDefault();
              setSelected(next);
              buttons.current[next]?.focus();
            }}
          >
            <span className="folio-label project-number">0{index + 1}</span>
            <span className="project-index-title">
              {item.name}
              <span>{item.category}</span>
            </span>
            <ArrowUpRightIcon size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        ))}
        <p className="project-index-note folio-label">
          Three projects.
          <br />
          Three different problems.
        </p>
      </div>
      <div className="project-panels">
        {items.map((item, index) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`project-${item.id}`}
            aria-labelledby={`tab-${item.id}`}
            hidden={selected !== index}
            tabIndex={0}
          >
            {children[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
