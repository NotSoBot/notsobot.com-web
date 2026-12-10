export interface TelegramLoginPayload {
  auth_date: number,
  first_name: string,
  hash: string,
  id: number,
  last_name?: string,
  photo_url?: string,
  username?: string,
}

interface TelegramWidgetGlobal {
  Login?: {
    auth: (
      options: { bot_id: string, lang?: string, request_access?: string },
      callback: (data: TelegramLoginPayload | false) => void,
    ) => void,
  },
}

declare global {
  interface Window {
    Telegram?: TelegramWidgetGlobal,
    __NSB_MOCK_TELEGRAM_LOGIN__?: (options: {
      botId: string,
      lang?: string,
    }) => Promise<TelegramLoginPayload | null> | TelegramLoginPayload | null,
  }
}

const TELEGRAM_WIDGET_SCRIPT_SRC = 'https://telegram.org/js/telegram-widget.js?22';
let widgetLoadPromise: Promise<void> | null = null;

function ensureTelegramWidgetScript(): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('Telegram Login Widget is only available in a browser.'));
  }
  if (window.Telegram?.Login?.auth) {
    return Promise.resolve();
  }
  if (widgetLoadPromise) {
    return widgetLoadPromise;
  }
  widgetLoadPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${TELEGRAM_WIDGET_SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(), {once: true});
      existing.addEventListener('error', () => {
        widgetLoadPromise = null;
        reject(new Error('Failed to load Telegram sign-in script.'));
      }, {once: true});
      return;
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = TELEGRAM_WIDGET_SCRIPT_SRC;
    script.onload = () => resolve();
    script.onerror = () => {
      widgetLoadPromise = null;
      reject(new Error('Failed to load Telegram sign-in script.'));
    };
    document.head.appendChild(script);
  });
  return widgetLoadPromise;
}

export async function openTelegramLoginPopup(
  botId: string,
  options?: { lang?: string },
): Promise<TelegramLoginPayload | null> {
  if (typeof window !== 'undefined' && typeof window.__NSB_MOCK_TELEGRAM_LOGIN__ === 'function') {
    return await window.__NSB_MOCK_TELEGRAM_LOGIN__({botId, lang: options?.lang});
  }
  await ensureTelegramWidgetScript();
  const authFn = window.Telegram?.Login?.auth;
  if (!authFn) {
    throw new Error('Telegram Login Widget did not initialize.');
  }
  return await new Promise<TelegramLoginPayload | null>((resolve) => {
    authFn(
      {
        bot_id: botId,
        lang: options?.lang,
        request_access: 'write',
      },
      (data) => resolve(data || null),
    );
  });
}
