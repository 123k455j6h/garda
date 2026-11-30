import { useState } from "react";

export function GearImage({
  src,
  alt,
  label,
  priority = false,
}: {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="aspect-gear overflow-hidden bg-paper">
      {failed ? (
        <div className="flex h-full items-center justify-center px-6 text-center font-display text-3xl text-muted">
          {label || alt || "ГАРДА"}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      )}
    </div>
  );
}
