import type { ReactNode } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="flex-1 container max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Docs Sidebar */}
          <aside className="w-64 shrink-0 max-lg:hidden">
            <nav className="sticky top-8 space-y-2">
              <h2 className="font-semibold text-foreground mb-4">Documentation</h2>
              <ul className="space-y-1">
                <li>
                  <Link href="/docs" className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                    Welcome
                  </Link>
                </li>
                <li>
                  <Link href="/docs/contributing" className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                    Contributing
                  </Link>
                </li>
                <li>
                  <Link href="/docs/guides" className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                    Usage Guides
                  </Link>
                </li>
                <li>
                  <Link href="/docs/api" className="block px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors">
                    API Reference
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
          
          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
