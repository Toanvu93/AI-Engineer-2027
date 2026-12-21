export type SyncStatus = "local" | "login" | "saving" | "cloud" | "error";

export const SYNC_TEXT: Record<SyncStatus, string> = {
  local: "Lưu trên thiết bị này",
  login: "Chưa đăng nhập",
  cloud: "Đã đồng bộ",
  saving: "Đang lưu…",
  error: "Chưa đồng bộ được",
};
