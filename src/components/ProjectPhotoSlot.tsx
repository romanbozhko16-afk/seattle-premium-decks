import Image from "next/image";

interface ProjectPhotoSlotProps {
  src: string;
  filename: string;
  alt: string;
  hasImage: boolean;
  label?: string;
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
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  variant = "card",
}: ProjectPhotoSlotProps) {
  if (hasImage) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${aspectClassName}`}>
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
      className={`relative flex flex-col justify-between overflow-hidden ${aspectClassName} ${
        isHero
          ? "bg-[#1B221F] text-[#F5F2EB]"
          : "bg-[#EAE5DA] text-ink"
      }`}
    >
      {/* Minimal architectural cedar & railing geometry */}
      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g
          stroke={isHero ? "#D48252" : "#8E411C"}
          strokeOpacity={isHero ? "0.18" : "0.14"}
          strokeWidth="1"
        >
          <line x1="0" y1="268" x2="640" y2="268" />
          <line x1="0" y1="302" x2="640" y2="302" />
          <line x1="0" y1="340" x2="640" y2="340" />
        </g>
        <g
          stroke={isHero ? "#F5F2EB" : "#161B19"}
          strokeOpacity={isHero ? "0.1" : "0.09"}
          strokeWidth="1"
          fill="none"
        >
          <line x1="48" y1="136" x2="592" y2="136" strokeWidth="1.5" />
          <line x1="48" y1="252" x2="592" y2="252" strokeWidth="1.5" />
          <line x1="80" y1="136" x2="80" y2="268" strokeWidth="1.75" />
          <line x1="320" y1="136" x2="320" y2="268" strokeWidth="1.75" />
          <line x1="560" y1="136" x2="560" y2="268" strokeWidth="1.75" />
        </g>
      </svg>

      <div className="relative z-10 p-4">
        {label && (
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
              isHero ? "text-[#C5CECA]" : "text-ink-muted"
            }`}
          >
            {label}
          </span>
        )}
      </div>

      <div className="relative z-10 px-4 py-3">
        <p
          className={`font-mono text-[11px] ${
            isHero ? "text-[#D48252]/90" : "text-ink-muted"
          }`}
        >
          {filename}
        </p>
      </div>
    </div>
  );
}
