import {
  Boxes,
  Building2,
  DoorOpen,
  HardHat,
  HelpCircle,
  Home,
  Landmark,
  Leaf,
  Monitor,
  Sofa,
  Store,
  Warehouse,
  Weight,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import { QUOTE_SERVICE_OPTIONS } from "@/lib/data/services";

const ICONS: Record<string, LucideIcon> = {
  "furniture-removal": Sofa,
  "appliance-removal": WashingMachine,
  "garage-cleanouts": Warehouse,
  "basement-cleanouts": Home,
  "property-cleanouts": Building2,
  "move-out-cleanouts": DoorOpen,
  "renovation-debris-removal": HardHat,
  "heavy-item-removal": Weight,
  "yard-waste-removal": Leaf,
  "electronics-removal": Monitor,
  "estate-cleanouts": Landmark,
  "commercial-junk-removal": Store,
  "mixed-load": Boxes,
  other: HelpCircle,
};

type Props = {
  selected: string[];
  onToggle: (id: string) => void;
};

export default function StepService({ selected, onToggle }: Props) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">What do you need gone?</h2>
      <p className="mt-2 text-sm text-ink/60">
        Select a service to get started. Choose more than one if you&apos;ve got a mixed load.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {QUOTE_SERVICE_OPTIONS.map((opt) => {
          const Icon = ICONS[opt.id] ?? HelpCircle;
          const isSelected = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onToggle(opt.id)}
              aria-pressed={isSelected}
              className={`focus-ring flex flex-col items-center gap-2 rounded-2xl border-2 px-3 py-5 text-center transition-all ${
                isSelected
                  ? "border-accent bg-accent-soft/50 shadow-md"
                  : "border-ink/10 bg-white hover:border-ink/25"
              }`}
            >
              <Icon className={`h-6 w-6 ${isSelected ? "text-accent-dark" : "text-ink/50"}`} aria-hidden />
              <span className="text-xs font-semibold leading-tight text-ink">{opt.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
