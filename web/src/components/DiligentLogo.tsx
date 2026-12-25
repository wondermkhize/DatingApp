type DiligentLogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { width: 120, height: 68 },
  md: { width: 160, height: 90 },
  lg: { width: 220, height: 124 },
};

export function DiligentLogo({ className = "", size = "md" }: DiligentLogoProps) {
  const dim = sizes[size];

  return (
    <span className={`inline-flex items-center ${className}`} aria-label="Diligent Dev">
      <img
        src="/partners/diligent-dev.svg"
        alt="Diligent Dev"
        width={dim.width}
        height={dim.height}
        className="h-auto max-w-full rounded-md bg-white"
      />
    </span>
  );
}
