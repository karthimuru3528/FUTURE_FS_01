import { useEffect } from "react";
// Sets title and meta description per page (basic SEO without extra libraries).
export function useSEO(title, description) {
  useEffect(() => {
    document.title = title;
    let m = document.querySelector('meta[name="description"]');
    if (m && description) m.setAttribute("content", description);
  }, [title, description]);
}
