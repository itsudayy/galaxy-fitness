import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router v6 doesn't scroll on navigation by itself — without this,
// clicking a link from partway down a page lands on the new page still
// scrolled down, and #hash links (About "What to Expect"/"Find Us") never
// scroll into view at all.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
