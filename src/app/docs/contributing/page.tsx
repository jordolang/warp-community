import type { Metadata } from 'next';
import { DocsPage, DocsBody, DocsDescription, DocsTitle } from 'fumadocs-ui/page';
import Link from 'next/link';

export default function Page() {
  return (
    <DocsPage>
      <DocsTitle>Contributing to Warp Community</DocsTitle>
      <DocsDescription>Learn how to contribute your own Warp Drive objects to the community collection</DocsDescription>
      <DocsBody>
        <div className="prose max-w-none">
          <h1>Contributing to Warp Community</h1>
          
          <p>
            We welcome contributions from developers at all levels! This guide will help you share your Warp Drive objects with the community.
          </p>

          <h2>What Can You Contribute?</h2>

          <h3>🤖 AI Prompts</h3>
          <p>Share your favorite AI prompts for:</p>
          <ul>
            <li>Code generation and refactoring</li>
            <li>Debugging and troubleshooting</li>
            <li>Documentation writing</li>
            <li>Code reviews and analysis</li>
            <li>Learning and explanations</li>
          </ul>

          <h3>⚙️ Workflows</h3>
          <p>Contribute command sequences and scripts for:</p>
          <ul>
            <li>Development automation</li>
            <li>System administration</li>
            <li>Database operations</li>
            <li>Deployment processes</li>
            <li>File manipulation</li>
            <li>Git operations</li>
          </ul>

          <h3>📓 Notebooks</h3>
          <p>Create interactive guides for:</p>
          <ul>
            <li>Setup and configuration tutorials</li>
            <li>Step-by-step processes</li>
            <li>Troubleshooting guides</li>
            <li>Best practices documentation</li>
            <li>Learning materials</li>
          </ul>

          <h3>📁 Folders</h3>
          <p>Organize related objects into:</p>
          <ul>
            <li>Technology-specific collections</li>
            <li>Project-based groupings</li>
            <li>Skill level categories</li>
            <li>Use case scenarios</li>
          </ul>

          <h2>Contribution Guidelines</h2>

          <h3>Quality Standards</h3>
          <ol>
            <li><strong>Clear Naming</strong>: Use descriptive, searchable names</li>
            <li><strong>Detailed Descriptions</strong>: Explain what the object does and when to use it</li>
            <li><strong>Proper Tags</strong>: Add relevant, specific tags for discoverability</li>
            <li><strong>Test Your Code</strong>: Ensure workflows and commands work as expected</li>
            <li><strong>Add Context</strong>: Include source URLs, references, or inspiration credits</li>
          </ol>

          <h3>Tagging Best Practices</h3>
          <p>Use specific, searchable tags:</p>
          <p><strong>Good tags</strong>: <code>git</code>, <code>docker</code>, <code>postgresql</code>, <code>deployment</code>, <code>backup</code>, <code>debugging</code></p>
          <p><strong>Avoid generic tags</strong>: <code>useful</code>, <code>important</code>, <code>misc</code>, <code>tools</code></p>

          <h2>How to Submit</h2>

          <h3>Using the Web Interface</h3>
          <ol>
            <li>Visit the <Link href="/submit">Submit page</Link></li>
            <li>Choose your object type</li>
            <li>Fill in all required fields</li>
            <li>Preview your submission</li>
            <li>Submit for community review</li>
          </ol>

          <h2>Community Standards</h2>

          <h3>Be Respectful</h3>
          <ul>
            <li>Use inclusive language</li>
            <li>Respect different skill levels</li>
            <li>Provide constructive feedback</li>
            <li>Help others learn and grow</li>
          </ul>

          <h3>Be Accurate</h3>
          <ul>
            <li>Test your contributions thoroughly</li>
            <li>Update objects when you discover improvements</li>
            <li>Acknowledge sources and inspiration</li>
            <li>Correct errors promptly</li>
          </ul>

          <h2>Example Workflow</h2>

          <pre><code>{`name: Git Commit with Conventional Format
command: |-
  git add .
  git commit -m "{{type}}({{scope}}): {{description}}"
tags:
  - git
  - conventional-commits
  - version-control
description: Create a git commit using conventional commit format for better changelog generation
arguments:
  - name: type
    description: Type of change (feat, fix, docs, style, refactor, test, chore)
  - name: scope
    description: Optional scope of the change (e.g., component, module)
  - name: description
    description: Short description of the change`}</code></pre>

          <hr />

          <p>Ready to contribute? <Link href="/submit">Submit your work →</Link></p>
        </div>
      </DocsBody>
    </DocsPage>
  );
}

export const metadata: Metadata = {
  title: 'Contributing to Warp Community',
  description: 'Learn how to contribute your own Warp Drive objects to the community collection',
};
