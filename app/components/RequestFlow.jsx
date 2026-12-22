import { Fragment } from "react";

const Node = ({ name, note, compact }) => (
  <span
    className={`flex min-w-0 flex-col justify-center rounded-chip border border-ink bg-canvas px-1.5 py-1 text-[11px] leading-snug [overflow-wrap:anywhere] ${
      compact ? "" : "sm:px-3 sm:text-[13px]"
    }`}
  >
    <span className="font-code font-semibold">{name}</span>
    <span className="mt-0.5">{note}</span>
  </span>
);

const Wire = () => (
  <span className="relative h-px self-center bg-ink">
    <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-ink" />
  </span>
);

// Draws how a request travels through a project: one start, then a row per
// path. `compact` keeps the phone sizes for small cards on large screens.
const RequestFlow = ({ flow, compact = false }) => (
  <span
    className={`absolute inset-0 grid auto-rows-fr grid-cols-[1fr_0.75rem_1.1fr_0.75rem_1.1fr] gap-y-2 bg-canvas p-2 ${
      compact
        ? ""
        : "sm:grid-cols-[1fr_2rem_1.1fr_2rem_1fr] sm:gap-y-3 sm:p-5"
    }`}
  >
    {flow.paths.map(([middle, end], index) => (
      <Fragment key={middle[0]}>
        {index === 0 && (
          <span
            className="grid"
            style={{ gridRow: `span ${flow.paths.length}` }}
          >
            <Node
              name={flow.start[0]}
              note={flow.start[1]}
              compact={compact}
            />
          </span>
        )}
        <Wire />
        <Node name={middle[0]} note={middle[1]} compact={compact} />
        <Wire />
        <Node name={end[0]} note={end[1]} compact={compact} />
      </Fragment>
    ))}
  </span>
);

export default RequestFlow;
