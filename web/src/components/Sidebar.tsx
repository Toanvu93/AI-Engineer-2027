import type { ReactNode } from "react";
import type { Tab } from "../hooks/useHashTab";

interface SidebarProps {
  tab: Tab;
  onTab: (tab: Tab) => void;
  collapsed: boolean;
  onToggle: () => void;
  /** Khối tài khoản, hiện ở đầu sidebar (chỉ trên màn hình rộng). */
  account: ReactNode;
}

const ITEMS: { tab: Tab; label: string; icon: ReactNode }[] = [
  {
    tab: "today",
    label: "Hôm nay",
    icon: (
      <>
        <path d="M4 11l8-7 8 7" />
        <path d="M6 10v10h12V10" />
      </>
    ),
  },
  {
    tab: "roadmap",
    label: "Lộ trình",
    icon: (
      <>
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="18" r="2.2" />
        <path d="M8 6h6a3 3 0 010 6h-4a3 3 0 000 6h6" />
      </>
    ),
  },
  {
    tab: "knowledge",
    label: "Kiến thức",
    icon: (
      <>
        <path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3z" />
        <path d="M5 17a3 3 0 013-3h10" />
      </>
    ),
  },
  {
    tab: "resources",
    label: "Tài nguyên",
    icon: (
      <>
        <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" />
        <path d="M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1" />
      </>
    ),
  },
];

export function Sidebar({ tab, onTab, collapsed, onToggle, account }: SidebarProps) {
  return (
    <nav className="tabs" aria-label="Chuyển mục">
      <div className="side-head">
        <span className="side-brand">AI · Data 2027</span>
        <button
          className="side-toggle"
          type="button"
          onClick={onToggle}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Mở rộng thanh bên" : "Thu gọn thanh bên"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
            <path d="M9.5 4.5v15" />
          </svg>
        </button>
      </div>
      <div className="acct-side">{account}</div>
      <div className="tabs-in">
        {ITEMS.map((it) => (
          <button
            key={it.tab}
            type="button"
            className="tab"
            data-tip={it.label}
            aria-current={tab === it.tab ? "page" : undefined}
            onClick={() => {
              onTab(it.tab);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {it.icon}
            </svg>
            <span className="lbl">{it.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
