import { usePluginData } from '@docusaurus/useGlobalData';
import type { Catalog } from './types';

export const useCatalog = () => usePluginData('certself-catalog') as Catalog;
