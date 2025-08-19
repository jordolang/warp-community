import type { Metadata } from 'next';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="max-w-none">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-4">API Reference</h1>
        <p className="text-xl text-muted-foreground">Complete API documentation for Warp Community</p>
      </div>
      
      <div className="prose prose-slate dark:prose-invert max-w-none">
          <h1>API Documentation</h1>
          
          <p>
            This page provides technical documentation for the components, data structures, and APIs used in the Warp Community project.
          </p>

          <h2>TypeScript Types</h2>

          <h3>WarpDriveObject</h3>
          <p>Base interface for all Warp Drive objects:</p>
          <pre><code>{`interface WarpDriveObject {
  id: string;
  name: string;
  description: string;
  tags: string[];
  author: {
    name: string;
    email?: string;
    url?: string;
  };
  created_at: string; // ISO 8601 timestamp
  updated_at: string; // ISO 8601 timestamp
  warp_drive_url: string;
  visibility: 'public' | 'private';
}`}</code></pre>

          <h3>WarpWorkflow</h3>
          <p>Extends WarpDriveObject for command workflows:</p>
          <pre><code>{`interface WarpWorkflow extends WarpDriveObject {
  type: 'workflow';
  command: string;
  arguments: WorkflowArgument[];
  shells: string[]; // e.g., ['bash', 'zsh', 'fish']
}

interface WorkflowArgument {
  name: string;
  description: string;
  required?: boolean;
  default?: string;
}`}</code></pre>

          <h3>WarpNotebook</h3>
          <p>Extends WarpDriveObject for interactive documentation:</p>
          <pre><code>{`interface WarpNotebook extends WarpDriveObject {
  type: 'notebook';
  content: string; // Markdown content
  blocks: NotebookBlock[];
}

interface NotebookBlock {
  type: 'text' | 'code' | 'command';
  content: string;
  language?: string; // for code blocks
}`}</code></pre>

          <h3>WarpPrompt</h3>
          <p>Extends WarpDriveObject for AI prompts:</p>
          <pre><code>{`interface WarpPrompt extends WarpDriveObject {
  type: 'prompt';
  prompt_text: string;
  model_recommendations?: string[];
  context?: string;
  examples?: PromptExample[];
}

interface PromptExample {
  input: string;
  output: string;
  description?: string;
}`}</code></pre>

          <h3>WarpFolder</h3>
          <p>Extends WarpDriveObject for organizing collections:</p>
          <pre><code>{`interface WarpFolder extends WarpDriveObject {
  type: 'folder';
  contents: string[]; // Array of object IDs
  folder_type?: 'technology' | 'project' | 'skill-level' | 'use-case';
}`}</code></pre>

          <h2>React Components</h2>

          <h3>WarpCard</h3>
          <p>Main component for displaying Warp Drive objects:</p>
          <pre><code>{`interface WarpCardProps {
  item: AnyWarpDriveObject;
  onSelect: (item: AnyWarpDriveObject) => void;
  variant?: 'default' | 'compact';
  className?: string;
}`}</code></pre>

          <h4>Usage Example:</h4>
          <pre><code>{`<WarpCard
  item={workflowObject}
  onSelect={(item) => window.open(item.warp_drive_url, '_blank')}
  variant="default"
/>`}</code></pre>

          <h3>SearchBar</h3>
          <p>Enhanced search component with real-time filtering:</p>
          <pre><code>{`interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (query: string) => void;
  placeholder?: string;
  className?: string;
}`}</code></pre>

          <h3>FilterTabs</h3>
          <p>Multi-dimensional filtering component:</p>
          <pre><code>{`interface FilterTabsProps {
  selectedTypes: WarpObjectType[];
  onTypesChange: (types: WarpObjectType[]) => void;
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  availableTags: string[];
}`}</code></pre>

          <h2>Data Filtering</h2>

          <h3>SearchFilters</h3>
          <p>Interface for search and filter state:</p>
          <pre><code>{`interface SearchFilters {
  query: string;
  types: WarpObjectType[];
  tags: string[];
}

type WarpObjectType = 'workflow' | 'notebook' | 'prompt' | 'folder';`}</code></pre>

          <h3>Filter Functions</h3>
          <p>Utility functions for filtering objects:</p>
          <pre><code>{`// Filter items based on search criteria
function filterItems(
  items: AnyWarpDriveObject[], 
  filters: SearchFilters
): AnyWarpDriveObject[]

// Extract unique tags from items
function getAllTags(items: AnyWarpDriveObject[]): string[]

// Search within object properties
function searchObjects(
  items: AnyWarpDriveObject[], 
  query: string
): AnyWarpDriveObject[]`}</code></pre>

          <h2>Utility Functions</h2>

          <h3>Date Formatting</h3>
          <pre><code>{`// Format ISO timestamps for display
function formatDate(isoString: string): string

// Get relative time (e.g., "2 days ago")
function getRelativeTime(isoString: string): string`}</code></pre>

          <h3>URL Validation</h3>
          <pre><code>{`// Validate Warp Drive URLs
function isValidWarpDriveUrl(url: string): boolean

// Extract object ID from Warp Drive URL
function extractObjectId(warpDriveUrl: string): string | null`}</code></pre>

          <h2>Configuration</h2>

          <h3>Environment Variables</h3>
          <ul>
            <li><code>NEXT_PUBLIC_API_BASE_URL</code> - Base URL for API calls</li>
            <li><code>NEXT_PUBLIC_WARP_DRIVE_BASE_URL</code> - Base URL for Warp Drive integration</li>
            <li><code>NODE_ENV</code> - Environment (development/production)</li>
          </ul>

          <h3>Build Configuration</h3>
          <p>The project uses Next.js 15 with the following key configurations:</p>
          <ul>
            <li>App Router for routing</li>
            <li>TypeScript for type safety</li>
            <li>Tailwind CSS for styling</li>
            <li>Fumadocs for documentation</li>
            <li>Turbopack for development</li>
          </ul>

          <h2>Error Handling</h2>

          <h3>Error Boundary</h3>
          <p>The application includes error boundaries for graceful error handling:</p>
          <pre><code>{`interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error }>;
}`}</code></pre>

          <h3>Loading States</h3>
          <p>Components implement loading states using skeletons:</p>
          <pre><code>{`// Loading skeleton for object cards
<Skeleton className="h-[200px] w-full rounded-lg" />

// Loading state in components
const [isLoading, setIsLoading] = useState(false);`}</code></pre>

          <hr />

          <p>For more information, see the <Link href="/docs/contributing">Contributing Guidelines</Link> or <Link href="/docs">main documentation</Link>.</p>
        </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: 'API Documentation - Warp Community',
  description: 'Technical documentation for components and data types',
};
