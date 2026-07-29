"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal, Sparkles, type LucideIcon } from "lucide-react";

type Props = {
  label: string;
  icons: LucideIcon[];
  beforeImage?: string;
  afterImage?: string;
};

/** Deterministic pseudo-random scatter so server/client markup always matches. */
function scatterStyle(i: number): React.CSSProperties {
  const left = 8 + ((i * 37) % 78);
  const top = 8 + ((i * 53) % 74);
  const rotate = ((i * 47) % 50) - 25;
  const scale = 0.7 + ((i * 13) % 45) / 100;
  const opacity = 0.22 + ((i * 19) % 35) / 100;
  return {
    left: `${left}%`,
    top: `${top}%`,
    transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
    opacity,
  };
}

function ClutterScene({ icons }: { icons: LucideIcon[] }) {
  const items = Array.from({ length: 11 }, (_, i) => icons[i % icons.length]);
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-ink via-ink-soft to-[#3a2f1f]">
      <div className="bg-grid-lines absolute inset-0 opacity-20" aria-hidden />
      {items.map((Icon, i) => (
        <Icon
          key={i}
          aria-hidden
          className="absolute h-10 w-10 text-gold sm:h-12 sm:w-12"
          style={scatterStyle(i)}
        />
      ))}
      <div aria-hidden className="absolute inset-0 bg-ink/25" />
    </div>
  );
}

function CleanScene() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-paper to-paper-dim">
      <div className="bg-grid-lines absolute inset-0 opacity-30" aria-hidden />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent-dark">
          <Sparkles className="h-8 w-8" aria-hidden />
        </span>
      </div>
    </div>
  );
}

export default function BeforeAfterSlider({ label, icons, beforeImage, afterImage }: Props) {
  const [value, setValue] = useState(50);
  const hasPhotos = Boolean(beforeImage && afterImage);

  return (
    <div className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden">
        <div className="absolute inset-0" aria-hidden>
          {hasPhotos ? (
            <Image
              src={beforeImage as string}
              alt={`${label} before Jojo's Junk Removal`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <ClutterScene icons={icons} />
          )}
          {!hasPhotos && (
            <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-paper">
              Before
            </span>
          )}
        </div>

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${value}%)` }}
          aria-hidden
        >
          {hasPhotos ? (
            <Image
              src={afterImage as string}
              alt={`${label} after Jojo's Junk Removal`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <CleanScene />
          )}
          {!hasPhotos && (
            <span className="absolute right-3 top-3 rounded-full bg-good px-3 py-1 text-xs font-bold text-white">
              After
            </span>
          )}
        </div>

        <div
          className="pointer-events-none absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_0_3px_rgba(0,0,0,0.15)]"
          style={{ left: `${value}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform group-hover:scale-110">
            <MoveHorizontal className="h-4 w-4" aria-hidden />
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label={`Before and after slider for ${label}`}
          className="focus-ring absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="px-4 py-3 text-sm font-bold text-ink">{label}</p>
    </div>
  );
}
