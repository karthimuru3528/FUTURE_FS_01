
import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      "section, .project-card, .contact-info-card, .hero-content, .hero-visual"
    );

    elements.forEach(element => {
      element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    elements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}
