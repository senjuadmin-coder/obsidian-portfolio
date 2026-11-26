export interface CapabilityCategory {
  id: string;
  label: string;
  focus: string;
  summary: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface JourneyStage {
  index: string;
  phase: string;
  title: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_CONFIG = {
  owner: 'Surya Narayanan',
  role: 'Creative Technologist & Systems Developer',
  locationNote: 'Building resilient software, digital media tools, and kinetic web interfaces.',
  intro:
    'Designing and engineering software at the intersection of offline-first systems, digital media security, and expressive computational interfaces.',
  contact: {
    email: 'hello@suryanarayanan.dev', // Editable: replace with your preferred public contact email
    githubUrl: 'https://github.com/', // Editable: replace with your GitHub profile URL
    linkedinUrl: 'https://linkedin.com/', // Editable: replace with your LinkedIn profile URL
    availabilityNote: 'Open to engineering collaborations, systems research, and creative web projects.',
  },
  about: {
    headline: 'Discipline in structure. Clarity in motion.',
    paragraphs: [
      'My work focuses on building software that holds up under constraint—whether that means communicating without cellular infrastructure, embedding structured data inside everyday media formats, or framing visual storytelling in the browser.',
      'Across systems development and creative frontends, I favor direct architecture, predictable state, and interfaces that respect both human attention and computational craft.',
    ],
  },
};

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: 'systems',
    label: 'Systems & Offline-First',
    focus: 'Resilient State & Local-First Design',
    summary:
      'Architecting applications and protocols that operate reliably when connectivity is intermittent or absent.',
    items: [
      { name: 'Peer & Mesh Topologies', role: 'Store-and-forward routing concepts and local node discovery' },
      { name: 'Local-First Persistence', role: 'Deterministic client state and conflict-aware sync patterns' },
      { name: 'Protocol Modeling', role: 'Compact message framing, deduplication, and hop-bounded relay' },
      { name: 'Fault-Tolerant UI', role: 'Clear delivery state feedback under degraded network conditions' },
    ],
  },
  {
    id: 'graphics',
    label: 'Graphics & Interaction',
    focus: 'Computational Canvas & Motion Systems',
    summary:
      'Building responsive 2D canvas visuals, typographic layouts, and accessible hardware-accelerated motion.',
    items: [
      { name: 'HTML5 Canvas & 2D Fields', role: 'Procedural geometry, halftone shaders, and pointer-reactive grids' },
      { name: 'Motion Architecture', role: 'Compositor-friendly transforms with reduced-motion fallbacks' },
      { name: 'Editorial Typography', role: 'Asymmetrical grids pairing display scale with tabular telemetry' },
      { name: 'Input Affordances', role: 'Context-aware desktop pointer states and full keyboard navigation' },
    ],
  },
  {
    id: 'media',
    label: 'Media & Security',
    focus: 'Information Hiding & Digital Formats',
    summary:
      'Exploring how binary payloads interact with image channels, bit-planes, and perceptual media structures.',
    items: [
      { name: 'Spatial Steganography', role: 'Least-significant-bit encoding and channel capacity analysis' },
      { name: 'Binary & Buffer Handling', role: 'TypedArray manipulation, bitmasking, and payload framing' },
      { name: 'Perceptual Integrity', role: 'Evaluating visual distortion thresholds across carrier media' },
      { name: 'Interactive Inspection', role: 'Visualizing encoded layers and extraction pipelines in browser tools' },
    ],
  },
  {
    id: 'web',
    label: 'Core Web Stack',
    focus: 'Type-Safe Frontend & Application Craft',
    summary:
      'Shipping maintainable, accessible web software with clean component boundaries and zero bloat.',
    items: [
      { name: 'TypeScript & React 19', role: 'Modular component systems, custom hooks, and strict typing' },
      { name: 'Tailwind CSS v4', role: 'Design-token-driven styling and responsive multi-column layouts' },
      { name: 'Semantic Accessibility', role: 'Landmark structure, keyboard parity, and contrast compliance' },
      { name: 'Vite Build Tooling', role: 'Fast bundling, clean asset organization, and lean runtime bundles' },
    ],
  },
];

export const ENGINEERING_JOURNEY: JourneyStage[] = [
  {
    index: '01',
    phase: 'Foundations',
    title: 'Core Programming & Web Architecture',
    description:
      'Started with foundational algorithms, browser fundamentals, and structured UI engineering—focusing on how state, layout, and network boundaries behave in real applications.',
    tags: ['TypeScript', 'HTML5', 'CSS Grid', 'Data Structures'],
  },
  {
    index: '02',
    phase: 'Applied Systems',
    title: 'Offline-First & Media Exploration',
    description:
      'Expanded into constraint-driven problem solving: exploring decentralized emergency relay concepts with ResQMesh and investigating pixel-level information hiding in digital media.',
    tags: ['Offline-First', 'Mesh Concepts', 'Steganography', 'Binary Buffers'],
  },
  {
    index: '03',
    phase: 'Creative Engineering',
    title: 'Editorial Interfaces & Visual Storytelling',
    description:
      'Combining systems discipline with expressive visual design—building interactive canvas compositions, manga-inspired creative tooling with THRIVES, and cohesive design systems.',
    tags: ['Canvas 2D', 'Editorial UI', 'Interaction Design', 'THRIVES'],
  },
];
