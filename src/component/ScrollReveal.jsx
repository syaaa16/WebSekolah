import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const scrollSelectors = [
  '.app-main section',
  '.app-main .hero-grid',
  '.app-main .hero-image-wrapper',
  '.app-main .hero-text-wrapper',
  '.app-main .program-tabs',
  '.app-main .why-box',
  '.app-main .spp-card',
  '.app-main .prestasi-card',
  '.app-main .fasilitas-card',
  '.app-main .industri-card',
  '.app-main .ekstra-card',
  '.app-main .guru-card',
  '.app-main .jurusan-detail-block',
  '.app-main .profil-image-wrapper',
  '.app-main .profil-text-wrapper',
  '.app-main .detail-content',
  '.app-main .berita-card',
  '.app-main .berita-card-content',
  '.app-main .card-content'
].join(',');

const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-reveal-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px'
      }
    );

    const observeNewElements = (root) => {
      const elements = Array.from(root.querySelectorAll(scrollSelectors));
      elements.forEach((element) => observer.observe(element));
    };

    observeNewElements(document);

    const mutationObserver = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (!mutation.addedNodes.length) continue;

        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;

          if (node.matches(scrollSelectors)) {
            observer.observe(node);
          }

          const nested = Array.from(node.querySelectorAll(scrollSelectors));
          nested.forEach((nestedNode) => observer.observe(nestedNode));
        });
      }
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
};

export default ScrollReveal;
