type ProjectWorkflowProps = {
  steps: string[];
};

/** Conceptual pipeline diagram — text-based, built only from verified step names. */
export function ProjectWorkflow({ steps }: ProjectWorkflowProps) {
  return (
    <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-3">
          <span className="rounded-sm border border-border px-3 py-2 font-mono text-xs uppercase tracking-wide text-muted">
            {step}
          </span>
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="text-muted sm:hidden">
              ↓
            </span>
          ) : null}
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="hidden text-muted sm:inline">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
