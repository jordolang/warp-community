import type { ReactNode } from 'react';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';

// Basic navigation tree
const docsTree = {
  name: 'Documentation',
  children: [
    {
      name: 'Welcome',
      url: '/docs',
    },
    {
      name: 'Contributing',
      url: '/docs/contributing',
    },
    {
      name: 'Usage Guides',
      url: '/docs/guides',
    },
    {
      name: 'API Reference',
      url: '/docs/api',
    },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout tree={docsTree} nav={{ title: 'Warp Community' }}>
      {children}
    </DocsLayout>
  );
}
