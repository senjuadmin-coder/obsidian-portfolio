export type ProjectCategory = 'Systems' | 'Security' | 'Creative';

export type ProjectVisualKind = 'resqmesh' | 'steganography' | 'thrives';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  aspectRatio: '16:10' | '4:3';
  viewportLabel: string;
  statusLabel: string;
  stack: string[];
  summary: string;
  problemContext: string;
  architectureNotes: string[];
  deliverables: string[];
  visualKind: ProjectVisualKind;
  /**
   * Optional path to a real screenshot (e.g., '/assets/projects/resqmesh.png').
   * When omitted or unavailable, the bespoke interactive procedural canvas renders instead.
   */
  previewImage?: string;
  /**
   * Editable external links. Leave undefined until live URLs are ready.
   */
  links?: {
    repository?: string;
    liveDemo?: string;
  };
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resqmesh',
    index: '01',
    title: 'ResQMesh',
    subtitle: 'Offline-first emergency communication system',
    category: 'Systems',
    aspectRatio: '16:10',
    viewportLabel: '16:10 · MESH TOPOLOGY',
    statusLabel: 'Concept & Systems Build',
    stack: ['Offline-First', 'Mesh Relay', 'Local Storage', 'TypeScript'],
    summary:
      'An offline-first emergency communication system designed around resilient peer-to-peer message relay when traditional cellular or internet infrastructure is unavailable.',
    problemContext:
      'During natural disasters or infrastructure outages, centralized communication networks are often the first point of failure. ResQMesh explores how local devices can maintain structured situational messaging without depending on an upstream server.',
    architectureNotes: [
      'Store-and-forward packet queuing so alerts persist locally until neighboring nodes enter range.',
      'Compact message envelopes separating urgency classification, node origin, and hop limits.',
      'Deterministic deduplication to prevent broadcast storms across overlapping local relays.',
      'High-contrast, low-cognitive-load interface crafted for clarity in high-stress situations.',
    ],
    deliverables: [
      'Offline-First Data Model',
      'Relay Topology Visualizer',
      'Emergency Broadcast UI',
    ],
    visualKind: 'resqmesh',
    featured: true,
  },
  {
    id: 'steganography-project',
    index: '02',
    title: 'Steganography Project',
    subtitle: 'Information hiding within digital media',
    category: 'Security',
    aspectRatio: '4:3',
    viewportLabel: '4:3 · BIT-PLANE MATRIX',
    statusLabel: 'Applied Media Study',
    stack: ['Steganography', 'Bit-Plane Encoding', 'Binary Buffers', 'Canvas API'],
    summary:
      'An exploration of hiding structured payloads inside digital media carriers while preserving perceptual fidelity and examining bit-level capacity trade-offs.',
    problemContext:
      'Unlike standard encryption that visibly scrambles data, steganography conceals the very existence of an embedded payload inside ordinary image or media buffers. This project investigates how low-order bit manipulation behaves across carrier pixels.',
    architectureNotes: [
      'Bit-plane isolation separating least-significant channels from visually dominant pixel bits.',
      'Structured payload header framing to encode length boundaries and extraction markers.',
      'Channel-level inspection comparing original carrier pixels against modified output matrices.',
      'Browser-native TypedArray processing for transparent client-side inspection without server uploads.',
    ],
    deliverables: [
      'Carrier Encoding Pipeline',
      'Bit-Plane Inspection View',
      'Payload Extraction Logic',
    ],
    visualKind: 'steganography',
    featured: true,
  },
  {
    id: 'thrives',
    index: '03',
    title: 'THRIVES',
    subtitle: 'Creative manga-inspired visual storytelling project',
    category: 'Creative',
    aspectRatio: '4:3',
    viewportLabel: '4:3 · PANEL COMPOSITION',
    statusLabel: 'Creative Direction',
    stack: ['Manga Framing', 'Editorial Layout', 'Canvas 2D', 'Interactive UI'],
    summary:
      'A creative manga-related project focused on expressive panel rhythm, screentone texture contrast, and kinetic digital storytelling built for the web.',
    problemContext:
      'Digital comics often flatten the pacing of print manga into uniform vertical scrolling. THRIVES investigates how asymmetrical browser grids, sharp panel gutters, and responsive ink textures can preserve dramatic reading cadence.',
    architectureNotes: [
      'Asymmetrical panel geometry inspired by editorial spread pacing and dynamic focal reveals.',
      'Procedural screentone dot matrices and stark black-white-accent contrast discipline.',
      'Keyboard-friendly sequence navigation allowing deliberate step-by-step scene transitions.',
      'Modular story data schema designed for adding chapters, panels, and visual annotations.',
    ],
    deliverables: [
      'Panel Layout Engine',
      'Halftone Visual Study',
      'Interactive Reader Flow',
    ],
    visualKind: 'thrives',
    featured: true,
  },
];
