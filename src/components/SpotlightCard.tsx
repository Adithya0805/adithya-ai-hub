import { useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  asButton?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className = "",
  onClick,
  asButton = false,
  type = "button",
  ariaLabel,
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleLeave = () => setSpot((s) => ({ ...s, active: false }));

  const overlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
      style={{
        opacity: spot.active ? 1 : 0,
        background: `radial-gradient(420px circle at ${spot.x}px ${spot.y}px, rgba(59,130,246,0.14), transparent 55%)`,
      }}
    />
  );

  const baseClass =
    "relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0D12] transition-colors duration-300 hover:border-[#3B82F6]/45";

  if (asButton) {
    return (
      <button
        ref={(el) => {
          ref.current = el;
        }}
        type={type}
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`${baseClass} text-left ${className}`}
      >
        {overlay}
        {children}
      </button>
    );
  }

  return (
    <div
      ref={(el) => {
        ref.current = el;
      }}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`${baseClass} ${className}`}
    >
      {overlay}
      {children}
    </div>
  );
}

export default SpotlightCard;
