export function SidebarPlaceholder() {
  return (
    <div
      id="sidebar-trigger-placeholder"
      aria-hidden="true"
      style={{
        position: "fixed",
        insetBlockStart: "1rem",
        insetInlineStart: "1rem",
        zIndex: 31,
        width: "3.25rem",
        height: "3.25rem",
        border: "1px solid var(--switch-border)",
        borderRadius: "1.1rem",
        background: "var(--switch-background)",
        pointerEvents: "none",
      }}
    />
  );
}
