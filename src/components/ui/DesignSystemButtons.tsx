import React from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  className = "",
  style,
  target,
  rel,
  type = "button",
}) => {
  if (to) {
    return (
      <Link to={to} className={`btn-primary ${className}`} style={style}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === "_blank" ? "noreferrer noopener" : undefined)}
        className={`btn-primary ${className}`}
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={`btn-primary ${className}`} style={style}>
      {children}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  to,
  href,
  onClick,
  className = "",
  style,
  target,
  rel,
  type = "button",
}) => {
  if (to) {
    return (
      <Link to={to} className={`btn-secondary ${className}`} style={style}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === "_blank" ? "noreferrer noopener" : undefined)}
        className={`btn-secondary ${className}`}
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={`btn-secondary ${className}`} style={style}>
      {children}
    </button>
  );
};
