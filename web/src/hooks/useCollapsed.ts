import { useCallback, useEffect, useState } from 'react';

const KEY = 'lotrinh-side';

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** Trạng thái thu gọn sidebar: nhớ trong localStorage, và gắn class lên <body> cho CSS. */
export function useCollapsed(): [boolean, () => void] {
  const [collapsed, setCollapsed] = useState(read);

  useEffect(() => {
    document.body.classList.toggle('side-collapsed', collapsed);
    try {
      localStorage.setItem(KEY, collapsed ? '1' : '0');
    } catch {
      /* bỏ qua */
    }
  }, [collapsed]);

  const toggle = useCallback(() => {
    setCollapsed((c) => !c);
  }, []);
  return [collapsed, toggle];
}
