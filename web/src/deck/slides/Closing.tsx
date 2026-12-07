import { Reveal, SlideFrame } from '../SlideKit';

const NOTES = [
  [
    'What it is for',
    'A coursework project for UW MSIS 510, Fundamentals of Machine Learning. It shows how to find songs that sound alike from the audio itself. It is not a product, and it is not affiliated with Spotify, Deezer or Hugging Face.',
  ],
  [
    'Rights',
    'Non-commercial use only: embeat and GigaMIDI are licensed for research. Audio previews are kept in private storage and are never redistributed or published.',
  ],
  [
    'Credits',
    'Data: embeat, GigaMIDI, Million Song Dataset, Lakh MIDI, Genius lyrics, Deezer previews. Models: MERT and CLAP. Charts: Bklit.',
  ],
] as const;

export function ClosingSlide() {
  return (
    <SlideFrame
      kicker="Use of this project"
      title="Made to learn from, free to explore"
      lede="Try it with a song of your own: hum it, play it, or upload a clip."
      layout="stack"
    >
      <div className="closing">
        <div className="closing__notes">
          {NOTES.map(([title, text], i) => (
            <Reveal key={title} i={3 + i} className="closing__note">
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal i={6} className="closing__foot">
          <a className="btn btn--primary btn--shine" href="#/">
            Open the demo <span aria-hidden="true">→</span>
          </a>
          <p className="mono">© 2026 Beat Recommender team</p>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
