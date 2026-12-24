import { useCallback, useEffect, useState } from 'react';

export type Tab = 'today' | 'roadmap' | 'knowledge' | 'resources';
export const TABS: readonly Tab[] = ['today', 'roadmap', 'knowledge', 'resources'];

function readHash(): Tab {
  const h = window.location.hash.slice(1);
  return TABS.find((t) => t === h) ?? 'today';
}

/** Tab hiện tại, lấy từ `location.hash` (ví dụ `#roadmap`). Hash lạ thì về `today`. */
export function useHashTab(): [Tab, (tab: Tab) => void] {
  const [tab, setTabState] = useState<Tab>(readHash);

  useEffect(() => {
    const onHash = (): void => {
      setTabState(readHash());
    };
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const setTab = useCallback((next: Tab) => {
    window.location.hash = next;
    setTabState(next);
    window.scrollTo(0, 0);
  }, []);

  return [tab, setTab];
}
