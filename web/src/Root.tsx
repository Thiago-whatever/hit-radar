import { lazy, Suspense, useSyncExternalStore } from 'react';
import { App } from './App';
import { PRESENTATION_HASH } from './config';

// The presentation (and the chart library it needs) is only downloaded when it is opened.
const Deck = lazy(() => import('./deck/Deck'));

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => {
    window.removeEventListener('hashchange', onChange);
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
