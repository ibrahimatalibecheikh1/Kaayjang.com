import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

// 1. DÉSACTIVATION DE LA COPIE DE TEXTE SUR L'INTERFACE (sans bloquer le défilement tactile à un doigt)
document.addEventListener('copy', (e: ClipboardEvent) => {
  const target = e.target as HTMLElement | null;
  if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) {
    e.preventDefault();
  }
});

document.addEventListener('cut', (e: ClipboardEvent) => {
  const target = e.target as HTMLElement | null;
  if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) {
    e.preventDefault();
  }
});

// Désactiver le menu contextuel clic-droit sur l'interface (évite le popup "Copier")
document.addEventListener('contextmenu', (e: MouseEvent) => {
  const target = e.target as HTMLElement | null;
  if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) {
    e.preventDefault();
  }
});

// Désactiver le glisser-déposer d'images
document.addEventListener('dragstart', (e: DragEvent) => {
  const target = e.target as HTMLElement | null;
  if (!target || (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA')) {
    e.preventDefault();
  }
});

// 2. DÉSACTIVATION DU ZOOM SUR MOBILE ET ORDINATEUR (sans jamais bloquer le défilement)
const preventGesture = (e: Event) => {
  e.preventDefault();
};

// A. Désactiver le zoom gestuel Safari (iOS et trackpad macOS)
document.addEventListener('gesturestart', preventGesture, { passive: false });
document.addEventListener('gesturechange', preventGesture, { passive: false });
document.addEventListener('gestureend', preventGesture, { passive: false });

// B. Désactiver uniquement le pincement à 2+ doigts sur mobile (1 doigt reste 100% libre)
document.addEventListener(
  'touchstart',
  (e: TouchEvent) => {
    if (e.touches.length > 1) {
      e.preventDefault();
    }
  },
  { passive: false }
);

document.addEventListener(
  'touchmove',
  (e: TouchEvent) => {
    if (e.touches.length > 1) {
      e.preventDefault();
    }
  },
  { passive: false }
);

// C. Zoom à la molette / trackpad (Ctrl + Molette ou pincement trackpad)
window.addEventListener(
  'wheel',
  (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
    }
  },
  { passive: false }
);

// D. Zoom au clavier desktop (QWERTY et AZERTY français)
window.addEventListener('keydown', (e: KeyboardEvent) => {
  if (
    (e.ctrlKey || e.metaKey) &&
    (
      e.key === '+' ||
      e.key === '-' ||
      e.key === '=' ||
      e.key === '_' ||
      e.key === '0' ||
      e.key === 'à' ||
      e.code === 'Equal' ||
      e.code === 'Minus' ||
      e.code === 'Digit0' ||
      e.code === 'NumpadAdd' ||
      e.code === 'NumpadSubtract' ||
      e.code === 'Numpad0'
    )
  ) {
    e.preventDefault();
  }
});

// E. Réinitialiser automatiquement le viewport si un navigateur mobile tente de changer l'échelle
if (typeof window !== 'undefined' && window.visualViewport) {
  const enforceInitialScale = () => {
    if (window.visualViewport && Math.abs(window.visualViewport.scale - 1) > 0.02) {
      const vp = document.querySelector('meta[name="viewport"]');
      if (vp) {
        vp.setAttribute(
          'content',
          'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover'
        );
      }
    }
  };
  window.visualViewport.addEventListener('resize', enforceInitialScale);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
