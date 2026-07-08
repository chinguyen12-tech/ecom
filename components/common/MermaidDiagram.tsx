"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface MermaidDiagramProps {
  chart: string;
  className?: string;
}

// mermaid touches `document` internally, so it's imported dynamically inside
// this effect rather than at module scope — a top-level import would still
// execute during the server-rendered pass of this "use client" component and
// crash before the browser ever sees it.
export default function MermaidDiagram({ chart, className = "" }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const diagramId = `mermaid-${rawId.replace(/:/g, "")}`;
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function render() {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({
          startOnLoad: false,
          theme: "neutral",
          themeVariables: {
            primaryColor: "#f9fafb",
            primaryBorderColor: "#111827",
            primaryTextColor: "#111827",
            lineColor: "#6b7280",
            tertiaryColor: "#f3f4f6",
            fontFamily: "inherit",
          },
        });
        const { svg } = await mermaid.render(diagramId, chart);
        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render diagram.");
        }
      }
    }

    render();
    return () => {
      cancelled = true;
    };
  }, [chart, diagramId]);

  if (error) {
    return (
      <p className="rounded-md border border-[var(--red-07)] bg-[var(--red-09)] p-4 text-sm text-[var(--red-03)]">
        Couldn&apos;t render diagram: {error}
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Diagram"
      className={`w-full overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-default)] p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full ${className}`}
    />
  );
}
