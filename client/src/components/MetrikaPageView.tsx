import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const COUNTER_ID = 105854842;

declare global {
  interface Window {
    ym?: (counterId: number, action: "hit", url: string, options: { referer: string }) => void;
  }
}

export function MetrikaPageView() {
  const { pathname, search } = useLocation();
  const previousUrl = useRef<string>(null);

  useEffect(() => {
    const url = window.location.origin + pathname + search;
    if (previousUrl.current === url || typeof window.ym !== "function") return;

    window.ym(COUNTER_ID, "hit", url, {
      referer: previousUrl.current ?? document.referrer,
    });
    previousUrl.current = url;
  }, [pathname, search]);

  return null;
}
