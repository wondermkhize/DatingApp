import { DiligentLogo } from "./DiligentLogo";

export function PartnerBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.28)] ring-1 ring-snow/20 ${
        compact ? "scale-95" : ""
      }`}
    >
      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-void/55">
        Built with
      </p>
      <DiligentLogo size={compact ? "sm" : "md"} />
    </div>
  );
}
