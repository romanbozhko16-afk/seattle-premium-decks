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
  roundedClassName?: string;
}

export function ProjectPhotoSlot({
  src,
  filename,
  alt,
  hasImage,
  label,
  aspectClassName = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  roundedClassName = "rounded-lg",
}: ProjectPhotoSlotProps) {
  if (hasImage) {
    return (
      <div
        className={`relative overflow-hidden bg-surface-muted ${roundedClassName} ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col justify-between overflow-hidden bg-surface-muted p-4 text-ink-muted ${roundedClassName} ${aspectClassName}`}
    >
      <span className="text-xs font-medium">{label || "Seattle, WA"}</span>
      <span className="font-mono text-[11px]">{filename}</span>
    </div>
  );
}
