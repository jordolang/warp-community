import type { Metadata } from 'next';
import { DocsPage, DocsBody, DocsDescription, DocsTitle } from 'fumadocs-ui/page';
import Link from 'next/link';

export default function Page() {
  return (
    <DocsPage>
      <DocsTitle>Usage Guides</DocsTitle>
      <DocsDescription>Comprehensive guides for each Warp Drive object type</DocsDescription>
      <DocsBody>
        <div className="prose max-w-none">
          <h1>Usage Guides</h1>
          
          <p>
            This guide provides detailed information on how to create, use, and optimize each type of Warp Drive object in the community collection.
          </p>

          <h2>🤖 AI Prompts</h2>

          <p>AI Prompts are pre-configured text templates designed to work with AI models like GPT, Claude, or local LLMs for development tasks.</p>

          <h3>When to Create AI Prompts</h3>
          <ul>
            <li>Code generation and refactoring tasks</li>
            <li>Debugging and troubleshooting assistance</li>
            <li>Documentation writing and improvement</li>
            <li>Code review and analysis</li>
            <li>Learning and explanation requests</li>
          </ul>

          <h3>AI Prompt Best Practices</h3>
          <ol>
            <li><strong>Be Specific</strong>: Include context about the programming language, framework, or domain</li>
            <li><strong>Provide Examples</strong>: Show expected input/output formats when possible</li>
            <li><strong>Set Clear Goals</strong>: Specify what the AI should focus on or avoid</li>
            <li><strong>Include Constraints</strong>: Mention code style, performance requirements, or limitations</li>
            <li><strong>Test Thoroughly</strong>: Verify the prompt works well with different AI models</li>
          </ol>

          <h3>Example AI Prompt Structure</h3>
          <pre><code>{`name: "React Component Code Review"
type: "prompt"
description: "AI prompt for comprehensive React component code reviews focusing on best practices, performance, and accessibility"
prompt_text: |
  Please review the following React component code and provide feedback on:
  
  1. Code structure and organization
  2. Performance optimizations
  3. Accessibility considerations
  4. React best practices
  5. Potential bugs or edge cases
  
  Component code:
  {{component_code}}
  
  Please provide specific suggestions with code examples where applicable.
tags: ["react", "code-review", "ai", "javascript", "frontend"]
model_recommendations: ["gpt-4", "claude-3", "codellama"]`}</code></pre>

          <h2>⚙️ Workflows</h2>

          <p>Workflows are command sequences and scripts that automate repetitive terminal tasks, development processes, and system administration.</p>

          <h3>When to Create Workflows</h3>
          <ul>
            <li>Multi-step development processes</li>
            <li>System administration tasks</li>
            <li>Database operations and maintenance</li>
            <li>Deployment and CI/CD processes</li>
            <li>File manipulation and organization</li>
            <li>Git operations and repository management</li>
          </ul>

          <h3>Workflow Best Practices</h3>
          <ol>
            <li><strong>Error Handling</strong>: Include proper error checking and fallbacks</li>
            <li><strong>Parameter Validation</strong>: Validate inputs before execution</li>
            <li><strong>Documentation</strong>: Provide clear descriptions and usage examples</li>
            <li><strong>Shell Compatibility</strong>: Test with different shells (bash, zsh, fish)</li>
            <li><strong>Security</strong>: Avoid hardcoded credentials and unsafe operations</li>
          </ol>

          <h3>Example Workflow Structure</h3>
          <pre><code>{`name: "Docker Container Health Check"
type: "workflow"
description: "Comprehensive health check for Docker containers with detailed reporting and restart capabilities"
command: |
  #!/bin/bash
  set -e
  
  CONTAINER_NAME="{{container_name}}"
  RESTART_ON_FAILURE="{{restart_on_failure:-false}}"
  
  # Check if container exists
  if ! docker ps -a --format "table {{.Names}}" | grep -q "^$CONTAINER_NAME$"; then
    echo "❌ Container '$CONTAINER_NAME' not found"
    exit 1
  fi
  
  # Get container status
  STATUS=$(docker inspect --format="{{.State.Status}}" "$CONTAINER_NAME")
  HEALTH=$(docker inspect --format="{{.State.Health.Status}}" "$CONTAINER_NAME" 2>/dev/null || echo "no-health-check")
  
  echo "📦 Container: $CONTAINER_NAME"
  echo "🔍 Status: $STATUS"
  echo "💚 Health: $HEALTH"
  
  # Check if container is unhealthy and restart if requested
  if [[ "$STATUS" != "running" || "$HEALTH" == "unhealthy" ]]; then
    if [[ "$RESTART_ON_FAILURE" == "true" ]]; then
      echo "🔄 Restarting container..."
      docker restart "$CONTAINER_NAME"
      echo "✅ Container restarted successfully"
    else
      echo "⚠️  Container needs attention (use restart_on_failure=true to auto-restart)"
    fi
  else
    echo "✅ Container is healthy and running"
  fi
arguments:
  - name: container_name
    description: Name of the Docker container to check
    required: true
  - name: restart_on_failure
    description: Whether to restart the container if unhealthy (true/false)
    required: false
    default: "false"
shells: ["bash", "zsh"]
tags: ["docker", "monitoring", "devops", "health-check", "automation"]`}</code></pre>

          <h2>📓 Notebooks</h2>

          <p>Notebooks are interactive documentation that combines explanatory text with executable code blocks, perfect for tutorials and runbooks.</p>

          <h3>When to Create Notebooks</h3>
          <ul>
            <li>Step-by-step setup and configuration guides</li>
            <li>Troubleshooting and diagnostic procedures</li>
            <li>Learning tutorials and educational content</li>
            <li>Best practices documentation with examples</li>
            <li>Complex multi-step processes</li>
          </ul>

          <h3>Notebook Best Practices</h3>
          <ol>
            <li><strong>Clear Structure</strong>: Use descriptive headers and logical flow</li>
            <li><strong>Executable Blocks</strong>: Ensure code blocks can be run independently</li>
            <li><strong>Prerequisites</strong>: List required tools, permissions, or setup</li>
            <li><strong>Explanations</strong>: Explain why each step is necessary</li>
            <li><strong>Troubleshooting</strong>: Include common issues and solutions</li>
          </ol>

          <h3>Example Notebook Structure</h3>
          <pre><code>{`name: "PostgreSQL Backup and Restore Guide"
type: "notebook"
description: "Complete guide for backing up and restoring PostgreSQL databases with best practices and troubleshooting"
content: |
  # PostgreSQL Backup and Restore Guide
  
  This notebook walks through the complete process of backing up and restoring PostgreSQL databases.
  
  ## Prerequisites
  
  - PostgreSQL client tools installed
  - Database connection credentials
  - Sufficient disk space for backups
  - Appropriate user permissions
  
  ## Step 1: Create a Backup
  
  First, let's create a full database backup using pg_dump:
  
  \`\`\`bash
  pg_dump -h localhost -U username -d database_name > backup_$(date +%Y%m%d).sql
  \`\`\`
  
  ## Step 2: Verify the Backup
  
  Check that the backup file was created successfully:
  
  \`\`\`bash
  ls -lh backup_*.sql
  head -20 backup_*.sql
  \`\`\`
  
  ## Step 3: Restore from Backup
  
  To restore the database from the backup:
  
  \`\`\`bash
  psql -h localhost -U username -d new_database_name < backup_20240819.sql
  \`\`\`
  
  ## Troubleshooting
  
  ### Common Issues
  
  1. **Permission denied**: Ensure the user has appropriate database privileges
  2. **Connection refused**: Check that PostgreSQL is running and accessible
  3. **Disk space**: Verify sufficient space for backup files
blocks:
  - type: code
    content: "pg_dump -h localhost -U username -d database_name > backup_$(date +%Y%m%d).sql"
    language: "bash"
  - type: code
    content: "ls -lh backup_*.sql"
    language: "bash"
  - type: code
    content: "psql -h localhost -U username -d new_database_name < backup_20240819.sql"
    language: "bash"
tags: ["postgresql", "database", "backup", "restore", "tutorial", "devops"]`}</code></pre>

          <h2>📁 Folders</h2>

          <p>Folders are organizational containers that group related Warp Drive objects by technology, project, skill level, or use case.</p>

          <h3>When to Create Folders</h3>
          <ul>
            <li>Technology-specific collections (e.g., "Docker Tools", "React Development")</li>
            <li>Project-based groupings (e.g., "E-commerce Setup", "Blog Platform")</li>
            <li>Skill level categories (e.g., "Beginner Git", "Advanced Kubernetes")</li>
            <li>Use case scenarios (e.g., "Database Administration", "CI/CD Pipeline")</li>
          </ul>

          <h3>Folder Organization Best Practices</h3>
          <ol>
            <li><strong>Logical Grouping</strong>: Group related objects that work together</li>
            <li><strong>Clear Naming</strong>: Use descriptive names that indicate the folder's purpose</li>
            <li><strong>Appropriate Size</strong>: Aim for 5-20 objects per folder</li>
            <li><strong>Consistent Tagging</strong>: Use tags that apply to most objects in the folder</li>
            <li><strong>Documentation</strong>: Provide a clear description of what's included</li>
          </ol>

          <h3>Example Folder Structure</h3>
          <pre><code>{`name: "React Development Essentials"
type: "folder"
description: "Essential workflows, prompts, and notebooks for React development including setup, testing, and deployment"
folder_type: "technology"
contents: [
  "react-component-generator-prompt",
  "create-react-app-setup-workflow",
  "jest-testing-notebook",
  "react-deployment-guide",
  "component-optimization-prompts"
]
tags: ["react", "javascript", "frontend", "development", "essentials"]`}</code></pre>

          <h2>📊 Quality Guidelines</h2>

          <h3>Universal Best Practices</h3>
          <ul>
            <li><strong>Descriptive Names</strong>: Use clear, searchable names that indicate purpose</li>
            <li><strong>Comprehensive Descriptions</strong>: Explain what the object does and when to use it</li>
            <li><strong>Specific Tags</strong>: Use relevant, specific tags for better discoverability</li>
            <li><strong>Test Everything</strong>: Verify that commands, prompts, and procedures work as expected</li>
            <li><strong>Provide Context</strong>: Include prerequisites, limitations, and usage examples</li>
            <li><strong>Keep Updated</strong>: Maintain objects as tools and best practices evolve</li>
          </ul>

          <h3>Quality Checklist</h3>
          <p>Before submitting any Warp Drive object, ensure it meets these criteria:</p>
          <ul>
            <li>✅ Clear, descriptive name</li>
            <li>✅ Comprehensive description with use cases</li>
            <li>✅ Relevant, specific tags (avoid generic terms)</li>
            <li>✅ Tested functionality with expected behavior</li>
            <li>✅ Proper error handling (for workflows)</li>
            <li>✅ Prerequisites and dependencies listed</li>
            <li>✅ Examples and usage guidance included</li>
            <li>✅ Appropriate difficulty level indicated</li>
            <li>✅ Author attribution and source references</li>
          </ul>

          <hr />

          <p>Ready to create your own objects? <Link href="/docs/contributing">Check out our Contributing Guidelines</Link> or <Link href="/submit">submit your work</Link>.</p>
        </div>
      </DocsBody>
    </DocsPage>
  );
}

export const metadata: Metadata = {
  title: 'Usage Guides - Warp Community',
  description: 'Comprehensive guides for each Warp Drive object type',
};
