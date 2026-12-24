export interface AccountUser {
  id: string;
  email: string;
  name: string;
}

/** Tên hiển thị: tên trong hồ sơ, nếu không có thì phần trước dấu @ của email. */
export function displayName(user: AccountUser): string {
  if (user.name !== '') {
    return user.name;
  }
  const local = user.email.split('@')[0] ?? '';
  return local !== '' ? local : 'Tài khoản';
}
