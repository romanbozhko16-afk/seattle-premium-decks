import Image from "next/image";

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
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  const isHero = variant === "hero";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col justify-between overflow-hidden border ${aspectClassName} ${
        isHero
          ? "border-line-strong bg-[#212925] text-[#F5F2EB]"
          : "border-line bg-[#E7E1D5] text-ink"
      }`}
    >
      {/* Restrained architectural framing & deck-board linework */}
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Subtle horizontal board spacing lines */}
        <g
          stroke={isHero ? "#D48252" : "#8E411C"}
          strokeOpacity={isHero ? "0.22" : "0.16"}
          strokeWidth="1"
        >
          <line x1="0" y1="248" x2="640" y2="248" />
          <line x1="0" y1="274" x2="640" y2="274" />
          <line x1="0" y1="302" x2="640" y2="302" />
          <line x1="0" y1="334" x2="640" y2="334" />
          <line x1="0" y1="370" x2="640" y2="370" />
        </g>
        {/* Architectural timber post & rail drafting lines */}
        <g
          stroke={isHero ? "#F5F2EB" : "#161B19"}
          strokeOpacity={isHero ? "0.14" : "0.12"}
          strokeWidth="1"
          fill="none"
        >
          <line x1="40" y1="116" x2="600" y2="116" strokeWidth="1.75" />
          <line x1="40" y1="234" x2="600" y2="234" strokeWidth="1.75" />
          <line x1="68" y1="116" x2="68" y2="248" strokeWidth="2" />
          <line x1="238" y1="116" x2="238" y2="248" strokeWidth="2" />
          <line x1="402" y1="116" x2="402" y2="248" strokeWidth="2" />
          <line x1="572" y1="116" x2="572" y2="248" strokeWidth="2" />
          <line x1="110" y1="116" x2="110" y2="234" />
          <line x1="152" y1="116" x2="152" y2="234" />
          <line x1="194" y1="116" x2="194" y2="234" />
          <line x1="280" y1="116" x2="280" y2="234" />
          <line x1="320" y1="116" x2="320" y2="234" />
          <line x1="360" y1="116" x2="360" y2="234" />
          <line x1="444" y1="116" x2="444" y2="234" />
          <line x1="486" y1="116" x2="486" y2="234" />
          <line x1="528" y1="116" x2="528" y2="234" />
        </g>
      </svg>

      {/* Quiet top location caption */}
      <div className="relative z-10 p-4">
        {label && (
          <span
            className={`inline-block font-mono text-[10.5px] uppercase tracking-[0.1em] ${
              isHero ? "text-[#D48252]" : "text-ink-muted"
            }`}
          >
            {label}
          </span>
        )}
      </div>

      {/* Quiet architectural filename footer strip (no camera badge chrome) */}
      <div
        className={`relative z-10 border-t px-4 py-2.5 ${
          isHero
            ? "border-white/15 bg-[#151C19]/88 text-[#E5E0D6]"
            : "border-line bg-canvas/90 text-ink"
        }`}
      >
        <p
          className={`font-mono text-[11px] leading-snug ${
            isHero ? "text-[#E6A47C]" : "text-cedar-700"
          }`}
        >
          <span className="opacity-70">public/images/projects/</span>
          <wbr />
          <span className="font-medium">{filename}</span>
        </p>
        {subtitle && (
          <p
            className={`mt-0.5 text-[11.5px] ${
              isHero ? "text-[#B6C0BC]" : "text-ink-muted"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
