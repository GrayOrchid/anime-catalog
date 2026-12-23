export type TextBadgeSize = "small" | "medium" | "large";

export type TextBadgeProps = {
  text: string;
  size?: TextBadgeSize;
  opacity?: number;
  className?: string;
};
