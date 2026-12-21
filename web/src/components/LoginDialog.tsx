import { useEffect, useRef, useState } from "react";
import { displayName, type AccountUser } from "../lib/account";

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
  const ref = useRef<HTMLDialogElement>(null);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  async function sendLink(): Promise<void> {
    const value = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      setMessage("Email chưa hợp lệ.");
      return;
    }
    setMessage("Đang gửi…");
    const error = await onEmail(value);
    setMessage(
      error
        ? `Không gửi được: ${error}`
        : "Đã gửi link đăng nhập. Mở email trên thiết bị này và bấm vào link.",
    );
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="login-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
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
              <button type="button" className="btn ghost" onClick={onSignOut}>
                Đăng xuất
              </button>
              <button type="button" className="btn ghost" onClick={onClose}>
                Đóng
              </button>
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
              <button
                type="button"
                className="btn"
                onClick={() => {
                  void sendLink();
                }}
              >
                Gửi link đăng nhập
              </button>
              <button type="button" className="btn ghost" onClick={onGithub}>
                Đăng nhập bằng GitHub
              </button>
              <button type="button" className="btn ghost" onClick={onClose}>
                Đóng
              </button>
            </div>
            <p className="sub" role="status" style={{ marginTop: 10 }}>
              {message}
            </p>
          </>
        )}
      </div>
    </dialog>
  );
}
