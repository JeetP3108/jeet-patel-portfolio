import type { CaseStudy } from "@/lib/content";

const metrics: Record<string, string> = {
  snoopy: "20 min → under 6 min",
  nanda: "15 min → under 6 min · ~45% less waste",
  emate: "Semantic retrieval with modular MCP APIs",
  nephroai: "Research-only · three UIs, one FastAPI source of truth",
};

export function CasePreview({ study }: { study: CaseStudy }) {
  return (
    <div className="liquid diagram">
      <p className="kicker">System design</p>
      <ol className="flow mt-4">
        {study.architecture.map((step, index) => (
          <li key={step.label}>
            <span className="flow-index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-semibold tracking-tight">{step.label}</p>
              <p className="muted mt-1 text-sm leading-6">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="metric mt-4 text-sm">{metrics[study.id]}</p>
    </div>
  );
}
