import { usePluginData } from '@docusaurus/useGlobalData';
import type { Catalog } from './types';

export const useCatalog = () => usePluginData('certself-catalog') as Catalog;
export const useCert = (id: string) => useCatalog().tracks.find(t => t.id === id)!;
