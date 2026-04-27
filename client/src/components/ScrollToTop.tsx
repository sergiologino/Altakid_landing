import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** С `BrowserRouter` нельзя использовать `ScrollRestoration` (нужен data router). Скролл наверх при смене страницы. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
