import { Reveal, SlideFrame } from '../SlideKit';

interface Node {
  id: string;
  name: string;
  where: string;
  note: string;
  /** What it exchanges with the storage hub. */
  io?: string;
  azure?: boolean;
  /** Reads from and writes to the storage hub. */
  spoke?: boolean;
}

const NODES: Node[] = [
  { id: 'embeat', name: 'Embeat', where: 'Hugging Face', note: '45M rows of metadata' },
  {
    id: 'crawler',
    name: 'Crawler',
    where: 'Azure Container Instances',
    note: 'ISRC to Deezer preview',
    azure: true,
    spoke: true,
  },
  {
    id: 'embed',
    name: 'Embedding job',
    where: 'Modal GPU',
    note: 'MERT vectors per slice',
    spoke: true,
  },
  {
    id: 'train',
    name: 'Training',
    where: 'Colab T4',
    note: 'head, index, evaluation',
    spoke: true,
  },
  {
    id: 'demo',
    name: 'Demo app',
    where: 'Hugging Face Space',
    note: 'ZeroGPU, Gradio /search',
    spoke: true,
  },
  { id: 'site', name: 'This website', where: 'GitHub Pages', note: 'record, upload, play' },
];

export function ArchitectureSlide() {
  return (
    <SlideFrame
      kicker="09 · Architecture"
      title={
        <>
          One <span className="azure">Azure</span> storage account at the center of everything
        </>
      }
      lede="Each stage runs wherever it is cheapest or free, and reads and writes the same blobs, all keyed by Spotify track_id."
      layout="stack"
    >
      <div className="arch">
        {NODES.map((n, i) => (
          <Reveal
            key={n.id}
            i={3 + i}
            className={`arch__node ${n.azure ? 'arch__node--azure' : ''}`}
          >
            <span className="arch__where mono">{n.where}</span>
            <strong className="arch__name">{n.name}</strong>
            <span className="arch__note">{n.note}</span>
            {i < NODES.length - 1 ? <span className="arch__next" aria-hidden="true" /> : null}
          </Reveal>
        ))}
        {NODES.map((n, i) =>
          n.spoke ? (
            <span
              key={`${n.id}-spoke`}
              className="arch__spoke"
              style={{ gridColumn: i + 1 }}
              aria-hidden="true"
            >
              <span className="arch__io mono">{n.io}</span>
            </span>
          ) : null,
        )}
        <Reveal i={9} className="arch__hub">
          <span className="arch__where mono">Azure Blob Storage · container deezer</span>
          <div className="arch__files mono">
            <span>previews/</span>
            <span>manifest.parquet</span>
            <span>embeddings/</span>
            <span>models/</span>
            <span>results/</span>
          </div>
        </Reveal>
      </div>
    </SlideFrame>
  );
}
