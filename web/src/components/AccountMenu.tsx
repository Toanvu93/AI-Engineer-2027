import { useEffect, useRef, useState } from "react";
import { displayName, type AccountUser } from "../lib/account";

interface AccountMenuProps {
  /** `side`: trong sidebar (màn hình rộng). `top`: ở header (màn hình nhỏ). */
  variant: "side" | "top";
  user: AccountUser | null;
  onOpenLogin: () => void;
  onSignOut: () => void;
}

const UserIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20a7 7 0 0114 0" />
  </svg>
);

export function AccountMenu({ variant, user, onOpenLogin, onSignOut }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent): void => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  if (!user) {
    return variant === "side" ? (
      <button type="button" className="tab acct-in" data-tip="Đăng nhập" onClick={onOpenLogin}>
        <UserIcon />
        <span className="lbl">Đăng nhập</span>
      </button>
    ) : (
      <button type="button" className="btn sm" onClick={onOpenLogin}>
        Đăng nhập
      </button>
    );
  }

  const name = displayName(user);
  const initial = (name[0] ?? "?").toUpperCase();

  if (variant === "top") {
    return (
      <button
        type="button"
        className="av"
        aria-label={`Tài khoản ${user.email}`}
        onClick={onOpenLogin}
      >
        {initial}
      </button>
    );
  }

  return (
    <div ref={root}>
      <button
        type="button"
        className="acct-chip"
        data-tip={name}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          setOpen((o) => !o);
        }}
      >
        <span className="av" aria-hidden="true">
          {initial}
        </span>
        <span className="who-t lbl">
          <b>{name}</b>
          <small>{user.email}</small>
        </span>
        <svg className="chev lbl" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open ? (
        <div className="menu" role="menu">
          <div className="menu-h">
            <b>{name}</b>
            <small>{user.email}</small>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
          >
            Đăng xuất
          </button>
        </div>
      ) : null}
    </div>
  );
}
