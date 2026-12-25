import React from 'react';
import Content from '@theme-original/NotFound/Content';

/**
 * GitHub Pages has no redirect rules and answers 404 for /certifications/, so this page sends such
 * visitors to /certifications. It runs before the page itself is drawn. The origin is spelled out because
 * a path such as //example.com would otherwise lead to another site.
 */
const DROP_SLASH = `(function(l){var p=l.pathname.replace(/\\/+$/,'');if(p&&p!==l.pathname)l.replace(l.origin+p+l.search+l.hash)})(location)`;

export default function NotFoundContent(props: { className?: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DROP_SLASH }} />
      <Content {...props} />
    </>
  );
}
