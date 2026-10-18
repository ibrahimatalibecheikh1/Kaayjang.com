/**
 * Module utilitaire pour Google Analytics 4 (gtag.js)
 * ID de mesure configuré : G-TQHDVWGMVF
 */

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Envoie une vue d'écran / page virtuelle à Google Analytics pour l'application SPA
 */
export const trackPageView = (pageTitle: string, pagePath: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_title: pageTitle,
      page_location: window.location.origin + pagePath,
      page_path: pagePath,
    });
  }
};

/**
 * Enregistre un événement personnalisé (sélection de classe, matière, lecture de cours, etc.)
 */
export const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
};
