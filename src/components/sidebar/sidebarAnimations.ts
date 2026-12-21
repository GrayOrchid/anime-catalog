import type { Variants } from "framer-motion";

export const sidebarPanelVariants: Variants = {
  hidden: {
    opacity: 0,
    x: "-100%",
    transition: { duration: 0.22, ease: "easeIn" },
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.26, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export const sidebarBackdropVariants: Variants = {
  hidden: { opacity: 0, transition: { duration: 0.18, ease: "easeIn" } },
  visible: { opacity: 1, transition: { duration: 0.22, ease: "easeOut" } },
};

export const reducedMotionSidebarPanelVariants: Variants = {
  hidden: { opacity: 0, x: 0, transition: { duration: 0 } },
  visible: { opacity: 1, x: 0, transition: { duration: 0 } },
};

export const reducedMotionSidebarBackdropVariants: Variants = {
  hidden: { opacity: 0, transition: { duration: 0 } },
  visible: { opacity: 1, transition: { duration: 0 } },
};
