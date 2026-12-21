import type { ReactNode } from "react";
import { SYNC_TEXT, type SyncStatus } from "../lib/syncStatus";

interface HeaderProps {
  status: SyncStatus;
  /** Nút tài khoản cho màn hình nhỏ (trên màn hình rộng, tài khoản nằm ở sidebar). */
  account: ReactNode;
}

export function Header({ status, account }: HeaderProps) {
  return (
    <header className="top">
      <div className="brand">
        <small>AI Engineer · Data Engineering</small>
        Lộ trình 52 tuần
      </div>
      <div className="top-r">
        <div className="sync" data-mode={status}>
          {SYNC_TEXT[status]}
        </div>
        <div className="acct-top">{account}</div>
      </div>
    </header>
  );
}
