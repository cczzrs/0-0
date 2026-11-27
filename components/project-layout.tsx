"use client";

import { useState, type ReactNode } from "react";

export function ProjectLayout({ children }: { children: ReactNode }) {
  const [layout, setLayout] = useState<"list" | "tiles">("list");

  return (
    <section id="projects" className={"projects projects--" + layout} aria-label="项目导航">
      <div className="layout-switch" role="group" aria-label="项目显示方式">
        <button type="button" title="列表" aria-label="列表" aria-pressed={layout === "list"} onClick={() => setLayout("list")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h12M9 12h12M9 19h12" /><path d="M3 4h2v2H3zM3 11h2v2H3zM3 18h2v2H3z" /></svg>
        </button>
        <button type="button" title="方块" aria-label="方块" aria-pressed={layout === "tiles"} onClick={() => setLayout("tiles")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
        </button>
      </div>
      <div className="project-grid">{children}</div>
    </section>
  );
}
