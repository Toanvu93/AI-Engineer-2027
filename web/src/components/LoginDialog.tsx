import { useState } from 'react';
import { displayName, type AccountUser } from '../lib/account';
import { Button } from './ui/Button';
import { ModalDialog } from './ui/ModalDialog';

interface LoginDialogProps {
  open: boolean;
  onClose: () => void;
  user: AccountUser | null;
  onEmail: (email: string) => Promise<string | null>;
  onGithub: () => void;
  onSignOut: () => void;
}

export function LoginDialog({
  open,
  onClose,
  user,
  onEmail,
  onGithub,
  onSignOut,
}: LoginDialogProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function sendLink(): Promise<void> {
    const value = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setMessage('Email chưa hợp lệ.');
      return;
    }
    setMessage('Đang gửi…');
    const error = await onEmail(value);
    setMessage(
      error
        ? `Không gửi được: ${error}`
        : 'Đã gửi link đăng nhập. Mở email trên thiết bị này và bấm vào link.'
    );
  }

  return (
    <ModalDialog open={open} onClose={onClose} aria-labelledby="login-title">
      <div className="dlg">
        {user ? (
          <>
            <h2 id="login-title">Tài khoản</h2>
            <p className="sub">
              Đang đăng nhập: <b>{displayName(user)}</b>
              <br />
              {user.email}
            </p>
            <p className="sub" style={{ marginTop: 8 }}>
              Tiến độ tự đồng bộ giữa các thiết bị cùng tài khoản.
            </p>
            <div className="row-actions">
              <Button variant="ghost" onClick={onSignOut}>
                Đăng xuất
              </Button>
              <Button variant="ghost" onClick={onClose}>
                Đóng
              </Button>
            </div>
          </>
        ) : (
          <>
            <h2 id="login-title">Đăng nhập để đồng bộ</h2>
            <p className="sub">
              Tiến độ sẽ đồng bộ giữa điện thoại và máy tính. Chưa đăng nhập thì tiến độ chỉ lưu
              trên thiết bị này.
            </p>
            <div className="field">
              <label htmlFor="auth-email">Email nhận link đăng nhập</label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div className="row-actions">
              <Button
                onClick={() => {
                  void sendLink();
                }}
              >
                Gửi link đăng nhập
              </Button>
              <Button variant="ghost" onClick={onGithub}>
                Đăng nhập bằng GitHub
              </Button>
              <Button variant="ghost" onClick={onClose}>
                Đóng
              </Button>
            </div>
            <p className="sub" role="status" style={{ marginTop: 10 }}>
              {message}
            </p>
          </>
        )}
      </div>
    </ModalDialog>
  );
}
