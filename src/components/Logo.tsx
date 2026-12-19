import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "mark-only" | "full" | "stacked";
  size?: "sm" | "md" | "lg";
  className?: string;
  linkToHome?: boolean;
}

export function BrandMark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims = size === "sm" ? 26 : size === "lg" ? 40 : 30;
  return (
    <svg
      width={dims}
      height={dims}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 group-hover:scale-[1.05]"
    >
      <rect width="40" height="40" rx="10" fill="#0B0D12" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="9.25"
        stroke="rgba(59,130,246,0.42)"
        strokeWidth="1.25"
      />
      <path
        d="M8.5 29L16.2 11L20.4 20.8"
        stroke="#F4F6FA"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6 23.2H18.8"
        stroke="#F4F6FA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M23.2 11V29"
        stroke="#3B82F6"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M31.8 11L23.8 20.4L32.1 29"
        stroke="#60A5FA"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  variant = "full",
  size = "md",
  className = "",
  linkToHome = true,
}: LogoProps) {
  const textSize = size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-[15px]";

  const content = (
    <span className={`group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <BrandMark size={size} />
      {variant !== "mark-only" && (
        <span
          className={`font-display ${textSize} font-semibold tracking-[-0.025em] text-[#F4F6FA]`}
        >
          Adithya Kuppusamy
        </span>
      )}
    </span>
  );

  if (!linkToHome) return content;

  return (
    <Link
      to="/"
      aria-label="Adithya Kuppusamy — Home"
      className="inline-flex items-center whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
    >
      {content}
    </Link>
  );
}

export default Logo;
