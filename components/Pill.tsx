export function Pill({ children, tone = "tag" }: { children: React.ReactNode; tone?: "tag" | "category" }) {
  return (
    <span
      className={
        tone === "category"
          ? "inline-flex items-center rounded-full border border-line px-2.5 py-1 text-xs font-medium text-fg"
          : "inline-flex items-center rounded-full bg-bg px-2.5 py-1 text-xs text-muted ring-1 ring-inset ring-line"
      }
    >
      {children}
    </span>
  );
}
