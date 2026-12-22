import Image from "next/image";
import { CameraIcon } from "@/components/Icons";

interface ProjectPhotoSlotProps {
  src: string;
  filename: string;
  alt: string;
  hasImage: boolean;
  label?: string;
  subtitle?: string;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  variant?: "card" | "hero";
}

export function ProjectPhotoSlot({
  src,
  filename,
  alt,
  hasImage,
  label,
  subtitle,
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  variant = "card",
}: ProjectPhotoSlotProps) {
  if (hasImage) {
    return (
      <div
        className={`relative overflow-hidden bg-slate-900 ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isHero = variant === "hero";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col justify-between overflow-hidden ${aspectClassName} ${
        isHero
          ? "bg-gradient-to-br from-[#202B33] via-[#1B252C] to-[#2B241E] text-[#FAF8F5]"
          : "bg-gradient-to-br from-[#EFEAE1] via-[#E9E2D6] to-[#DFD5C5] text-[#182026]"
      }`}
    >
      {/* Subtle architectural wood-plank and framing linework */}
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Deck board horizontal perspective lines */}
        <g
          stroke={isHero ? "#C97442" : "#9A4A20"}
          strokeOpacity={isHero ? "0.22" : "0.18"}
          strokeWidth="1.2"
        >
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="265" x2="640" y2="265" />
          <line x1="0" y1="292" x2="640" y2="292" />
          <line x1="0" y1="322" x2="640" y2="322" />
          <line x1="0" y1="356" x2="640" y2="356" />
          <line x1="0" y1="392" x2="640" y2="392" />
        </g>
        {/* Clean vertical railing & structural framing elevation */}
        <g
          stroke={isHero ? "#FAF8F5" : "#182026"}
          strokeOpacity={isHero ? "0.14" : "0.12"}
          strokeWidth="1.5"
          fill="none"
        >
          <line x1="48" y1="120" x2="592" y2="120" strokeWidth="2.5" />
          <line x1="48" y1="230" x2="592" y2="230" strokeWidth="2.5" />
          <line x1="64" y1="120" x2="64" y2="240" strokeWidth="3" />
          <line x1="236" y1="120" x2="236" y2="240" strokeWidth="3" />
          <line x1="408" y1="120" x2="408" y2="240" strokeWidth="3" />
          <line x1="576" y1="120" x2="576" y2="240" strokeWidth="3" />
          <line x1="108" y1="120" x2="108" y2="230" />
          <line x1="150" y1="120" x2="150" y2="230" />
          <line x1="192" y1="120" x2="192" y2="230" />
          <line x1="278" y1="120" x2="278" y2="230" />
          <line x1="320" y1="120" x2="320" y2="230" />
          <line x1="364" y1="120" x2="364" y2="230" />
          <line x1="450" y1="120" x2="450" y2="230" />
          <line x1="492" y1="120" x2="492" y2="230" />
          <line x1="534" y1="120" x2="534" y2="230" />
        </g>
        {/* Subtle PNW cedar corner accent bar */}
        <rect
          x="0"
          y="0"
          width="640"
          height="5"
          fill={isHero ? "#C97442" : "#9A4A20"}
          fillOpacity={isHero ? "0.7" : "0.45"}
        />
      </svg>

      {/* Top Tag */}
      <div className="relative z-10 flex items-center justify-between gap-2 p-4">
        {label ? (
          <span
            className={`inline-flex items-center rounded px-2.5 py-1 text-xs font-semibold tracking-wide ${
              isHero
                ? "bg-white/10 text-[#FAF8F5] backdrop-blur-xs"
                : "bg-[#182026]/90 text-[#FAF8F5]"
            }`}
          >
            {label}
          </span>
        ) : (
          <span />
        )}
        <span
          className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${
            isHero
              ? "bg-black/30 text-[#E5DFD5]"
              : "bg-white/75 text-[#3E4C56]"
          }`}
        >
          <CameraIcon className="h-3.5 w-3.5" />
          Photo Slot
        </span>
      </div>

      {/* Bottom Filename & Spec Box */}
      <div className="relative z-10 p-4">
        <div
          className={`rounded-lg border px-3.5 py-2.5 ${
            isHero
              ? "border-white/15 bg-[#12181D]/85 text-[#FAF8F5]"
              : "border-[#CFC7B9] bg-[#FAF8F5]/92 text-[#182026]"
          }`}
        >
          <p
            className={`font-mono text-[11px] font-medium leading-snug ${
              isHero ? "text-[#E6A47C]" : "text-[#8C431E]"
            }`}
          >
            <span className="opacity-75">public/images/projects/</span>
            <wbr />
            <span className="font-semibold">{filename}</span>
          </p>
          {subtitle && (
            <p
              className={`mt-1 text-xs ${
                isHero ? "text-[#CBD3D8]" : "text-[#4D5A63]"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
