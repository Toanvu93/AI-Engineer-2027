import { useCallback, useRef, useState } from 'react';
import { useDismiss } from '../hooks/useDismiss';
import { displayName, type AccountUser } from '../lib/account';
import { Button } from './ui/Button';
import { ChevronDownIcon, UserIcon } from './ui/icons';

interface AccountMenuProps {
  /** `side`: trong sidebar (màn hình rộng). `top`: ở header (màn hình nhỏ). */
  variant: 'side' | 'top';
  user: AccountUser | null;
  onOpenLogin: () => void;
  onSignOut: () => void;
}

export function AccountMenu({ variant, user, onOpenLogin, onSignOut }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
  }, []);
  useDismiss(open, root, close);

  if (!user) {
    return variant === 'side' ? (
      <button type="button" className="tab acct-in" data-tip="Đăng nhập" onClick={onOpenLogin}>
        <UserIcon />
        <span className="lbl">Đăng nhập</span>
      </button>
    ) : (
      <Button size="sm" onClick={onOpenLogin}>
        Đăng nhập
      </Button>
    );
  }

  const name = displayName(user);
  const initial = (name[0] ?? '?').toUpperCase();

  if (variant === 'top') {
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
        <ChevronDownIcon className="chev lbl" />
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
