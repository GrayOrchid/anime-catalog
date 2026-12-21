import type { SVGProps } from "react";

export function CatalogIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 4.75A1.75 1.75 0 0 1 6.75 3H20v15H6.75A1.75 1.75 0 0 0 5 19.75v-15Z" />
      <path d="M5 19.75A1.75 1.75 0 0 1 6.75 18H20M8.5 7h8M8.5 10h8" />
    </svg>
  );
}
