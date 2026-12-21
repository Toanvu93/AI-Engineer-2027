import { useCallback, useEffect, useMemo, useReducer } from "react";
import { freshProgress, loadProgress, STORAGE_KEY, type Progress } from "../lib/progress";

type Action =
  | { type: "done"; id: string; value: boolean; ts: number }
  | { type: "start"; date: string; ts: number }
  | { type: "video"; week: number; spec: string | null; ts: number }
  | { type: "reset"; start: string; ts: number }
  | { type: "replace"; progress: Progress };

/** Bản sao của `obj` không có khóa `key`. */
function without<T>(obj: Record<string, T>, key: string): Record<string, T> {
  return Object.fromEntries(Object.entries(obj).filter(([k]) => k !== key));
}

function reducer(state: Progress, action: Action): Progress {
  switch (action.type) {
    case "done": {
      const done: Record<string, 1> = action.value
        ? { ...state.done, [action.id]: 1 }
        : without(state.done, action.id);
      return { ...state, done, ts: action.ts };
    }
    case "start":
      return { ...state, start: action.date, ts: action.ts };
    case "video": {
      const key = String(action.week);
      const vid = action.spec ? { ...state.vid, [key]: action.spec } : without(state.vid, key);
      return { ...state, vid, ts: action.ts };
    }
    case "reset":
      return { ...freshProgress(action.start), ts: action.ts };
    case "replace":
      return action.progress;
  }
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export interface UseProgress {
  progress: Progress;
  setDone: (id: string, value: boolean) => void;
  setStart: (date: string) => void;
  setVideo: (week: number, spec: string | null) => void;
  reset: () => void;
  /** Thay toàn bộ (dùng khi nhận dữ liệu từ đám mây); giữ nguyên `ts` được truyền vào. */
  replace: (progress: Progress) => void;
}

export function useProgress(startDefault: string): UseProgress {
  const [progress, dispatch] = useReducer(reducer, undefined, () =>
    loadProgress(readStorage(), startDefault),
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* không có localStorage: bỏ qua */
    }
  }, [progress]);

  const setDone = useCallback((id: string, value: boolean) => {
    dispatch({ type: "done", id, value, ts: Date.now() });
  }, []);
  const setStart = useCallback((date: string) => {
    dispatch({ type: "start", date, ts: Date.now() });
  }, []);
  const setVideo = useCallback((week: number, spec: string | null) => {
    dispatch({ type: "video", week, spec, ts: Date.now() });
  }, []);
  const reset = useCallback(() => {
    dispatch({ type: "reset", start: startDefault, ts: Date.now() });
  }, [startDefault]);
  const replace = useCallback((p: Progress) => {
    dispatch({ type: "replace", progress: p });
  }, []);

  return useMemo(
    () => ({ progress, setDone, setStart, setVideo, reset, replace }),
    [progress, setDone, setStart, setVideo, reset, replace],
  );
}
