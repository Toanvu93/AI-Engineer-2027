import type { Session } from '@supabase/supabase-js';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AccountUser } from '../lib/account';
import { mergeRemote, toRemoteRow } from '../lib/mergeRemote';
import type { Progress } from '../lib/progress';
import { supabase, TABLE } from '../lib/supabase';
import { encodeDone } from '../lib/syncCodec';
import type { SyncStatus } from '../lib/syncStatus';

type Syncing = 'saving' | 'cloud' | 'error';

const str = (x: unknown): string => (typeof x === 'string' ? x : '');
const redirectUrl = (): string => window.location.origin + window.location.pathname;

function toUser(session: Session | null): AccountUser | null {
  const u = session?.user;
  if (!u) {
    return null;
  }
  const md = u.user_metadata;
  return {
    id: u.id,
    email: u.email ?? '',
    name: str(md.full_name) || str(md.name) || str(md.user_name),
  };
}

export interface UseSupabaseSync {
  status: SyncStatus;
  user: AccountUser | null;
  /** Gửi link đăng nhập qua email. Trả về thông báo lỗi, hoặc null nếu gửi được. */
  signInEmail: (email: string) => Promise<string | null>;
  signInGithub: () => Promise<void>;
  signOut: () => Promise<void>;
}

/**
 * Đồng bộ tiến độ với Supabase. Bản có `ts` mới hơn thắng (xem mergeRemote).
 * Sau khi đăng nhập: kéo bản đám mây về và so sánh. Sau mỗi thay đổi: đẩy lên sau 700 ms.
 */
export function useSupabaseSync(
  progress: Progress,
  replace: (progress: Progress) => void
): UseSupabaseSync {
  const [user, setUser] = useState<AccountUser | null>(null);
  const [syncing, setSyncing] = useState<Syncing>('saving');
  const progressRef = useRef(progress);
  const lastSynced = useRef(0);
  const ready = useRef(false);
  const pulling = useRef(false);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(toUser(session));
      if (session) {
        setSyncing('saving');
      } // đang chờ kéo dữ liệu đám mây về
    });
    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const push = useCallback(async (uid: string, p: Progress) => {
    setSyncing('saving');
    const { error } = await supabase.from(TABLE).upsert({
      user_id: uid,
      done: encodeDone(p),
      start_date: p.start,
      ts: p.ts,
      updated_at: new Date().toISOString(),
    });
    if (error) {
      setSyncing('error');
      return;
    }
    lastSynced.current = p.ts;
    setSyncing('cloud');
  }, []);

  const pull = useCallback(
    async (uid: string) => {
      if (pulling.current) {
        return;
      }
      pulling.current = true;
      try {
        const { data, error } = await supabase
          .from(TABLE)
          .select('done,start_date,ts')
          .eq('user_id', uid)
          .maybeSingle();
        if (error) {
          setSyncing('error');
          return;
        }
        ready.current = true;
        const local = progressRef.current;
        const decision = mergeRemote(local, toRemoteRow(data));
        if (decision.action === 'adopt-remote') {
          lastSynced.current = decision.next.ts;
          replace(decision.next);
          setSyncing('cloud');
        } else if (decision.action === 'push-local') {
          await push(uid, local);
        } else {
          lastSynced.current = local.ts;
          setSyncing('cloud');
        }
      } catch {
        setSyncing('error');
      } finally {
        pulling.current = false;
      }
    },
    [push, replace]
  );

  const uid = user?.id;

  // Đăng nhập (hoặc đổi tài khoản): kéo dữ liệu về và so sánh.
  useEffect(() => {
    ready.current = false;
    if (!uid) {
      return;
    }
    // Hoãn một nhịp để việc cập nhật state không diễn ra ngay trong thân effect.
    const timer = setTimeout(() => {
      void pull(uid);
    }, 0);
    return () => {
      clearTimeout(timer);
    };
  }, [uid, pull]);

  // Mở lại tab: kéo dữ liệu mới nhất từ thiết bị khác.
  useEffect(() => {
    if (!uid) {
      return;
    }
    const onVisible = (): void => {
      if (!document.hidden) {
        void pull(uid);
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [uid, pull]);

  // Có thay đổi mới trên máy: đẩy lên sau 700 ms.
  useEffect(() => {
    if (!uid || !ready.current || progress.ts <= lastSynced.current) {
      return;
    }
    const timer = setTimeout(() => {
      void push(uid, progress);
    }, 700);
    return () => {
      clearTimeout(timer);
    };
  }, [progress, uid, push]);

  const signInEmail = useCallback(async (email: string) => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectUrl() },
    });
    return error ? error.message : null;
  }, []);

  const signInGithub = useCallback(async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: redirectUrl() },
    });
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  return {
    status: user ? syncing : 'login',
    user,
    signInEmail,
    signInGithub,
    signOut,
  };
}
