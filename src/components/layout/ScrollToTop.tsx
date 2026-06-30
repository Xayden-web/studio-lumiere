import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollTop } from "../../lib/useLenis";

/** Remet le scroll en haut à chaque changement de route. */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollTop();
  }, [pathname]);
  return null;
}
