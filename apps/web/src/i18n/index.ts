/**
 * i18n/index.ts — hệ thống đa ngôn ngữ tối giản cho VCut Studio (R1-107).
 *
 * - Hai ngôn ngữ: `vi` (mặc định) và `en`.
 * - Chuỗi lưu trong `vi.json` / `en.json`, truy cập bằng `t("topbar.play")`.
 * - Ngôn ngữ đang chọn lưu trong localStorage (`vcut-lang`).
 * - Thiếu key ở `en` → fallback về `vi` → cuối cùng trả về chính key.
 *
 * Phạm vi hiện tại: chuỗi giao diện chính (TopBar, splash, MediaBin, nút đóng modal).
 * Các panel chuyên sâu (Inspector, Timeline...) vẫn hardcode tiếng Việt — hạ tầng
 * đã sẵn sàng để dịch dần, xem `i18n/README.md`.
 */
import { useSyncExternalStore } from "react";
import vi from "./vi.json";
import en from "./en.json";

const DICTS = { vi, en } as const;
export type Lang = keyof typeof DICTS;

function lookup(dict: unknown, key: string): string | undefined {
  const parts = key.split(".");
  // 1) Đi lồng nhau như cũ (transition → opt → fade → label).
  let cur: unknown = dict;
  for (const part of parts) {
    if (typeof cur !== "object" || cur === null) {
      cur = undefined;
      break;
    }
    cur = (cur as Record<string, unknown>)[part];
  }
  if (typeof cur === "string") return cur;
  // 2) Key phẳng: vi/en.json lưu "opt.fade.label" là MỘT key trong object
  // `transition` nên tách dấu chấm đi lạc — thử gộp phần còn lại thành key
  // phẳng ở từng tầng (transition["opt.fade.label"]).
  cur = dict;
  for (let i = 0; i < parts.length; i++) {
    if (typeof cur !== "object" || cur === null) return undefined;
    const obj = cur as Record<string, unknown>;
    const flat = parts.slice(i).join(".");
    if (typeof obj[flat] === "string") return obj[flat] as string;
    cur = obj[parts[i]];
  }
  return undefined;
}

const STORAGE_KEY = "vcut-lang";
let lang: Lang = "vi";
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "vi" || saved === "en") lang = saved;
} catch {
  /* localStorage không khả dụng (SSR/test) — giữ mặc định */
}

const listeners = new Set<() => void>();

/** Phase 10 G5 — người nghe đổi ngôn ngữ kèm giá trị mới (bridge desktop dùng để báo main). */
const langChangeListeners = new Set<(lang: Lang) => void>();

/** Đăng ký nhận ngôn ngữ mới mỗi khi setLang chạy. Trả về hàm huỷ đăng ký. */
export function onLangChange(cb: (lang: Lang) => void): () => void {
  langChangeListeners.add(cb);
  return () => {
    langChangeListeners.delete(cb);
  };
}

export function getLang(): Lang {
  return lang;
}

export function setLang(next: Lang): void {
  if (next === lang) return;
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* bỏ qua */
  }
  listeners.forEach((fn) => fn());
  langChangeListeners.forEach((fn) => fn(next));
}

/** Lấy chuỗi theo key, có fallback vi → key. Hỗ trợ thay thế `{name}`. */
export function t(key: string, vars?: Record<string, string>): string {
  const raw =
    lookup(DICTS[lang], key) ?? lookup(DICTS.vi, key) ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? `{${name}}`);
}

/** Hook React: re-render component khi đổi ngôn ngữ. */
export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    getLang,
    getLang
  );
}
