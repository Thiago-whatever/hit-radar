import { lazy, Suspense, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { App } from './App';
import { PRESENTATION_HASH } from './config';

// The presentation (and the chart library it needs) is only downloaded when it is opened.
const loadDeck = () => import('./deck/Deck');
const Deck = lazy(loadDeck);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Route changes cross-fade through the View Transitions API. The deck is fetched while the old
 * page is still frozen on screen, so there is never a blank frame in between.
 */
function subscribe(onChange: () => void) {
  const onHash = () => {
    if (!('startViewTransition' in document) || reducedMotion()) {
      onChange();
      return;
    }
    document.startViewTransition(async () => {
      if (window.location.hash.startsWith(PRESENTATION_HASH)) await loadDeck();
      flushSync(onChange);
    });
  };
  window.addEventListener('hashchange', onHash);
  return () => {
    window.removeEventListener('hashchange', onHash);
  };
}

const inPresentation = () => window.location.hash.startsWith(PRESENTATION_HASH);

/** Hash routing: the demo is the default, `#/presentation` opens the slide deck. */
export function Root() {
  const presentation = useSyncExternalStore(subscribe, inPresentation);
  return presentation ? (
    <Suspense fallback={null}>
      <Deck />
    </Suspense>
  ) : (
    <App />
  );
}
