"use client";
import { usePathname } from "next/navigation";

const ideas = ["Red dot", "Pile", "Ask me", "Backs"];

/** Only for the test version: jumps between the four ideas, at the new part. */
const Switcher = () => {
  const path = usePathname();
  return (
    <nav
      aria-label="Test versions"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-[12px] border border-line bg-canvas p-1 text-sm font-medium"
    >
      {ideas.map((name, i) => {
        const isHere = path === `/idea/${i + 1}`;
        return (
          // A full load, so every idea starts fresh.
          <a
            key={name}
            href={`/idea/${i + 1}#skills`}
            aria-current={isHere ? "page" : undefined}
            className={`flex h-10 items-center gap-1.5 whitespace-nowrap rounded-btn px-3 transition-colors ${
              isHere ? "bg-ink text-canvas" : "text-muted hover:text-ink"
            }`}
          >
            {i + 1}
            <span className="hidden sm:inline">{name}</span>
          </a>
        );
      })}
    </nav>
  );
};

export default Switcher;
