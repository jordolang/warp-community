import type { Metadata } from 'next';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="max-w-none">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Welcome to Warp Community</h1>
        <p className="text-xl text-muted-foreground">A community-driven collection of Warp Drive objects</p>
      </div>
      
      <div className="prose prose-slate dark:prose-invert max-w-none">
          <h1>Welcome to Warp Community</h1>
          
          <p>
            The <strong>Warp Community</strong> is a collaborative platform where developers share and discover powerful Warp Drive objects including AI prompts, interactive notebooks, custom workflows, and organized folders.
          </p>

          <h2>What are Warp Drive Objects?</h2>
          
          <p>Warp Drive objects are reusable components that enhance your terminal experience in <a href="https://warp.dev" target="_blank" rel="noopener noreferrer">Warp</a>. They include:</p>

          <ul>
            <li><strong>🤖 AI Prompts</strong>: Pre-configured prompts for code generation, debugging, and development tasks</li>
            <li><strong>📓 Notebooks</strong>: Interactive documentation with runnable code blocks</li>
            <li><strong>⚙️ Workflows</strong>: Automated command sequences and scripts</li>
            <li><strong>📁 Folders</strong>: Organized collections of related objects</li>
          </ul>

          <h2>Getting Started</h2>

          <h3>Browse the Collection</h3>

          <p>Explore our growing collection of community-contributed objects:</p>

          <ol>
            <li>Visit the <Link href="/browse">Browse page</Link> to see all available objects</li>
            <li>Use the search and filter tools to find specific content</li>
            <li>Click on any object to view details and open it in Warp</li>
          </ol>

          <h3>Contributing Your Work</h3>

          <p>Share your own Warp Drive objects with the community:</p>

          <ol>
            <li>Go to the <Link href="/submit">Submit page</Link> to contribute</li>
            <li>Follow our <Link href="/docs/contributing">Contribution Guidelines</Link></li>
            <li>Help others discover powerful workflows and tools</li>
          </ol>

          <h2>Popular Objects</h2>

          <p>Some of the most popular objects in our collection include:</p>

          <ul>
            <li><strong>Git Status Enhanced</strong>: Advanced git status with colored output and detailed information</li>
            <li><strong>Docker Management</strong>: Comprehensive Docker container management workflows</li>
            <li><strong>Database Backup</strong>: Automated backup scripts for PostgreSQL and MySQL</li>
            <li><strong>Kubernetes Deployment</strong>: Step-by-step K8s deployment guides</li>
          </ul>

          <h2>Community</h2>

          <p>Join our vibrant community of developers:</p>

          <ul>
            <li><strong>Discord</strong>: Join discussions and get help at <a href="https://discord.com/invite/warpdotdev" target="_blank" rel="noopener noreferrer">discord.com/invite/warpdotdev</a></li>
            <li><strong>GitHub</strong>: Contribute to the project at <a href="https://github.com/warpdotdev" target="_blank" rel="noopener noreferrer">github.com/warpdotdev</a></li>
            <li><strong>Twitter</strong>: Follow updates at <a href="https://twitter.com/warpdotdev" target="_blank" rel="noopener noreferrer">@warpdotdev</a></li>
          </ul>

          <hr />

          <p>Ready to supercharge your terminal? <Link href="/browse">Start exploring →</Link></p>
        </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: 'Welcome to Warp Community',
  description: 'A community-driven collection of Warp Drive objects',
};
