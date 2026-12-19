import { useState } from "react";

interface ProjectVisualProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function ProjectVisual({
  src,
  alt,
  title,
  subtitle,
  aspectClass = "aspect-[4/3]",
  className = "",
  priority = false,
}: ProjectVisualProps) {
  const [errored, setErrored] = useState(false);
  const showFallback = !src || errored;

  return (
    <div
      className={`relative overflow-hidden bg-[#0B0D12] ${aspectClass} ${className}`}
    >
      {showFallback ? (
        <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#0F172A] via-[#0B0D12] to-[#111827] p-6">
          <div className="mb-3 h-px w-12 bg-[#3B82F6]" />
          <p className="font-display text-xl font-semibold tracking-tight text-[#F4F6FA]">
            {title}
          </p>
          {subtitle && (
            <p className="mt-1 text-sm text-[#9AA3B5]">{subtitle}</p>
          )}
        </div>
      ) : (
        <>
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            referrerPolicy="no-referrer"
            onError={() => setErrored(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(5,6,8,0.04) 40%, rgba(5,6,8,0.68) 100%)",
            }}
          />
        </>
      )}
    </div>
  );
}

export default ProjectVisual;
