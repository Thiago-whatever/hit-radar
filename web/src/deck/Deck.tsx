import { m } from 'motion/react';
import type { CSSProperties } from 'react';
import '../styles/tailwind.css';
import { LogoMark } from '../components/icons';
import { NavContext, SlideProvider } from './SlideKit';
import { SLIDES } from './slides';
import { useDeck } from './useDeck';
import './theme.css';
import './deck.css';
import './slides.css';

const exit = () => {
  window.location.hash = '';
};

const pad = (n: number) => String(n).padStart(2, '0');

/** The presentation: one full-screen slide at a time, moved with keys, wheel, swipe or the rail. */
export default function Deck() {
  const { index, visits, goTo, next, prev } = useDeck(SLIDES.length, exit);
  const goToId = (id: string) => {
    goTo(SLIDES.findIndex((s) => s.id === id));
  };

  return (
    <div className="deck" role="region" aria-roledescription="carousel" aria-label="Presentation">
      <div className="deck__bar">
        <a className="deck__brand" href="#/">
          <LogoMark width={20} height={20} />
          Beat Recommender
        </a>
        <button type="button" className="deck__exit" onClick={exit}>
          Back to the demo <kbd>Esc</kbd>
        </button>
      </div>

      <NavContext.Provider value={goToId}>
        <div className="deck__track" style={{ '--i': index } as CSSProperties}>
          {SLIDES.map(({ id, Slide }, i) => (
            <section
              key={id}
              className="slide"
              aria-hidden={i !== index}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}`}
              inert={i !== index}
            >
              <SlideProvider value={{ active: i === index, visit: visits[i] ?? 0 }}>
                <Slide />
              </SlideProvider>
            </section>
          ))}
        </div>
      </NavContext.Provider>

      <nav className="deck__rail" aria-label="Slides">
        {SLIDES.map(({ id, title }, i) => (
          <button
            key={id}
            type="button"
            className="deck__dot"
            aria-label={`Slide ${i + 1}: ${title}`}
            aria-current={i === index ? 'step' : undefined}
            onClick={(e) => {
              goTo(i);
              e.currentTarget.blur();
            }}
          />
        ))}
      </nav>

      <div className="deck__controls">
        <span className="deck__hint mono">Space · Enter · ↓ next</span>
        <span className="deck__count mono">
          {pad(index + 1)} / {pad(SLIDES.length)}
        </span>
        <button
          type="button"
          className="deck__step"
          aria-label="Previous slide"
          disabled={index === 0}
          onClick={(e) => {
            prev();
            e.currentTarget.blur();
          }}
        >
          ↑
        </button>
        <button
          type="button"
          className="deck__step"
          aria-label="Next slide"
          disabled={index === SLIDES.length - 1}
          onClick={(e) => {
            next();
            e.currentTarget.blur();
          }}
        >
          ↓
        </button>
      </div>

      <m.div
        className="deck__progress"
        aria-hidden="true"
        animate={{ scaleX: (index + 1) / SLIDES.length }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
