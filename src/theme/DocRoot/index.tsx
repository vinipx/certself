/** Study-guide pages get the same certification bar as the practice pages. */
import React from 'react';
import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import DocRoot from '@theme-original/DocRoot';
import type DocRootType from '@theme/DocRoot';
import type { WrapperProps } from '@docusaurus/types';
import CertFrame from '@site/src/components/CertFrame';
import { useCatalog } from '@site/src/lib/catalog';

export default function DocRootWrapper(props: WrapperProps<typeof DocRootType>) {
  const { pathname } = useLocation();
  const base = useBaseUrl('/');
  const entry = useCatalog().tracks.find(t => pathname.startsWith(`${base}${t.id}/`));
  return entry ? <CertFrame id={entry.id}><DocRoot {...props} /></CertFrame> : <DocRoot {...props} />;
}
