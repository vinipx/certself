import type { Topic } from '@site/src/lib/types';

/** How people browse the catalog. Only topics that a track uses are shown. */
const topics: Topic[] = [
  { id: 'ai', name: 'AI and machine learning' },
  { id: 'cloud', name: 'Cloud' },
  { id: 'architecture', name: 'Architecture' },
  { id: 'devops', name: 'DevOps and platform' },
  { id: 'security', name: 'Security' },
  { id: 'data', name: 'Data' },
  { id: 'development', name: 'Software development' },
  { id: 'networking', name: 'Networking' },
];

export default topics;
