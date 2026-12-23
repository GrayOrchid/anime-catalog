import type { CSSProperties } from "react";
import type { TextBadgeProps } from "./model";
import "./textBadge.css";

export function TextBadge({ text, size = "medium", opacity = 1, className }: TextBadgeProps) {
  const safeOpacity = Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 1;

  return (
    <span
      className={`text-badge text-badge--${size}${className ? ` ${className}` : ""}`}
      style={{ "--text-badge-opacity": safeOpacity } as CSSProperties}
    >
      {text}
    </span>
  );
}
