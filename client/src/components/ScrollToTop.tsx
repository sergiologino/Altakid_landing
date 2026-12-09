import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** С `BrowserRouter` нельзя использовать `ScrollRestoration` (нужен data router). Скролл наверх при смене страницы. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
