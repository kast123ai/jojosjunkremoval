import Image from "next/image";

const SIZES = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20 sm:h-24 sm:w-24",
} as const;

type Props = {
  size?: keyof typeof SIZES;
  className?: string;
  priority?: boolean;
};

/** The official Jojo's Junk Removal mascot artwork, background removed. */
export default function MascotLogo({ size = "md", className = "", priority = false }: Props) {
  return (
    <span className={`relative inline-block shrink-0 ${SIZES[size]} ${className}`}>
      <Image
        src="/images/brand/logo-mascot-transparent.png"
        alt="Jojo's Junk Removal logo"
        fill
        sizes="120px"
        priority={priority}
        className="object-contain drop-shadow-md"
      />
    </span>
  );
}
