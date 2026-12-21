type SidebarTriggerProps = {
  expanded: boolean;
  controls: string;
  onClick: () => void;
};

export function SidebarTrigger({ expanded, controls, onClick }: SidebarTriggerProps) {
  return (
    <button
      className="sidebar-trigger"
      type="button"
      aria-label={expanded ? "Закрыть меню" : "Открыть меню"}
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onClick}
    >
      <span />
      <span />
      <span />
    </button>
  );
}
