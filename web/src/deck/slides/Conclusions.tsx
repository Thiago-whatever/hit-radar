import { Reveal, SlideFrame } from '../SlideKit';

/** Four findings, two per question, each led by its number. Limits and caveats live in the appendix (Obstacles). */
const FINDINGS = [
  {
    tag: 'Q1 · Sound alike · The audio speaks for itself',
    value: '0.25 → 0.57',
    tone: 'teal',
    head: 'genre accuracy on unseen artists: Spotify’s 9 numbers → our audio vectors',
    text: 'We never told the model a genre, yet its map groups hip-hop, Latin, South Asian and ambient on its own. Once we blocked the tempo shortcut, it learned the texture of the sound.',
  },
  {
    tag: 'Q1 · Sound alike · Genre lines blur',
    value: '0.48',
    tone: 'teal',
    head: 'share of a song’s 10 sound-alikes in its own genre (0.09 by chance)',
    text: 'Far above chance, yet half of what sounds alike comes from another genre. Artists are not genres: a song’s genre is its artist’s label, and the sound blurs right across it. So don’t stick to your genre: your next favourite song may be somewhere you don’t expect.',
  },
  {
    tag: 'Q2 · Popular · Sound gets you in the running',
    value: '0.72',
    tone: 'lavender',
    head: 'AUC predicting a hit from sound alone, across 1.5M songs',
    text: 'Well above chance (0.5). Within one artist, the bigger songs are louder, more energetic and more danceable: sound is a real signal, not just the artist in disguise.',
  },
  {
    tag: 'Q2 · Popular · Among contenders, the artist leads',
    value: '0.81 → 0.63',
    tone: 'lavender',
    head: 'AUC of sound + year + genre, all songs → songs already in the top 5%',
    text: 'Once songs already sound like hits, sound stops separating them: real audio adds 0.01, and Blank Space (72) outscores its closest match (52). The artist is the strongest signal we measured (association, not cause). We predicted this before running the models.',
  },
] as const;

export function ConclusionsSlide() {
  return (
    <SlideFrame
      kicker="Conclusions"
      title="Audio alone finds songs that sound alike. Sounding like a hit doesn’t pick the hit."
      layout="stack"
    >
      <div className="verdict__wrap">
        <div className="verdict" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          {FINDINGS.map((f, i) => (
            <Reveal key={f.tag} i={2 + i} className={`verdict__card verdict__card--${f.tone}`}>
              <span className="verdict__tag mono">
                {String(i + 1).padStart(2, '0')} · {f.tag}
              </span>
              <span className="verdict__value">{f.value}</span>
              <h3 className="verdict__head">{f.head}</h3>
              <p className="verdict__text">{f.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal i={6}>
          <p className="verdict__next mono">
            Next: a blind listening test, artist popularity without the song itself, and release
            data (singles, videos, playlists).
          </p>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
