import { Reveal, SlideFrame } from '../SlideKit';

const CARDS = [
  ['Data', 'Half the table has no genre', 'Genre is a proxy only, checked with a hand audit'],
  ['Data', '13.6% of rows are repeats', 'One row per ISRC; the query’s own artist is excluded'],
  [
    'Data',
    'Lyrics and MIDI subsets are biased',
    'Compared to the whole table before reusing anything',
  ],
  ['Audio', 'Previews are copyrighted', 'Private storage; code rebuilds the set from IDs'],
  ['Model', 'The tempo shortcut', 'Tempo-grouped batches, same-artist and noisy pairs'],
  ['Model', 'Weak on microphone audio', 'Trained on noise, room and phone copies'],
  ['Infra', 'No VM quota on a student plan', 'Container job on Azure, resumable'],
  ['Infra', 'Shared GPU quota on the demo', 'Daily-limit message, and a switch to pause search'],
] as const;

export function ObstaclesSlide() {
  return (
    <SlideFrame
      kicker="13 · Obstacles"
      title="What went wrong, and what we did about it"
      layout="stack"
    >
      <div className="cards">
        {CARDS.map(([tag, problem, fix], i) => (
          <Reveal key={problem} i={2 + i} className={`panel card card--${tag.toLowerCase()}`}>
            <span className="card__tag mono">{tag}</span>
            <h3 className="panel__title">{problem}</h3>
            <p className="panel__text card__fix">{fix}</p>
          </Reveal>
        ))}
      </div>
    </SlideFrame>
  );
}
