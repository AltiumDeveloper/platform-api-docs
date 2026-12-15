import React, { Children, type ReactNode } from "react";

// Collapsible changelog section, as in the tracker's own page: date › Breaking/Non-breaking › bounded context › kind.
// The first child (the section heading) becomes the <summary>. Native <details>, open by default: thousands of these
// render on a year page, so no per-section React state.
export function ChangelogSection({ level, children }: { level: number; children: ReactNode }): JSX.Element {
  const [heading, ...body] = Children.toArray(children);
  return (
    <details open className="cl-section" data-level={level}>
      <summary>{heading}</summary>
      {body}
    </details>
  );
}

const setAll = (open: boolean) => {
  document.querySelectorAll<HTMLDetailsElement>("details.cl-section").forEach((section) => {
    section.open = open;
  });
};

export function ChangelogToggleAll(): JSX.Element {
  return (
    <div className="cl-toggle-all">
      <button type="button" className="button button--sm button--secondary" onClick={() => setAll(true)}>
        Expand all
      </button>
      <button type="button" className="button button--sm button--secondary" onClick={() => setAll(false)}>
        Collapse all
      </button>
    </div>
  );
}
