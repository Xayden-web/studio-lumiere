import { useEffect } from "react";

type Props = { title: string; description: string };

/** Met à jour title + meta description par page (SPA). */
export default function SEO({ title, description }: Props) {
  useEffect(() => {
    document.title = title;
    const set = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    set("description", description);
  }, [title, description]);
  return null;
}
