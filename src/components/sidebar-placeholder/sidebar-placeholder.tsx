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
        color: "var(--switch-foreground)",
        boxShadow: "0 5px 16px rgb(22 34 55 / 9%)",
        pointerEvents: "none",
        display: "grid",
        alignContent: "center",
        justifyItems: "center",
        gap: "0.28rem",
      }}
    >
      <span style={{ display: "block", width: "1.2rem", height: "2px", borderRadius: "2px", background: "currentColor" }} />
      <span style={{ display: "block", width: "1.2rem", height: "2px", borderRadius: "2px", background: "currentColor" }} />
      <span style={{ display: "block", width: "1.2rem", height: "2px", borderRadius: "2px", background: "currentColor" }} />
    </div>
  );
}
