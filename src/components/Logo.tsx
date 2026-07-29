type Props = {
  variant?: "full" | "compact";
  onLight?: boolean;
  className?: string;
};

/**
 * Typographic wordmark, always paired with <MascotLogo/> for the icon —
 * used for the "JOJO'S JUNK REMOVAL" text lockup in nav/footer/hero.
 */
export default function Logo({ variant = "full", onLight = false, className = "" }: Props) {
  const wordColor = onLight ? "text-ink" : "text-paper";

  if (variant === "compact") {
    return <span className={`font-hero text-xl tracking-wide ${wordColor} ${className}`}>JOJO&apos;S</span>;
  }

  return (
    <span className={`flex flex-col leading-none ${className}`}>
      <span className={`font-hero text-2xl tracking-wide ${wordColor}`}>JOJO&apos;S</span>
      <span className="mt-0.5 inline-block w-fit rounded-sm bg-accent px-1.5 py-0.5 font-display text-[10px] font-bold tracking-[0.2em] text-ink">
        JUNK REMOVAL
      </span>
    </span>
  );
}
