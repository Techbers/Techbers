import { useEffect } from "react";

export default function MotionSystem({ pathname }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const targets = document.querySelectorAll(
      "main section, main article, main form, main details, main h1, main h2, main h3, main img"
    );

    targets.forEach((element, index) => {
      element.classList.add("motion-ready");
      element.style.setProperty("--motion-delay", `${Math.min((index % 6) * 55, 275)}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" }
    );

    targets.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
