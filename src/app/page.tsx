"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WarpCard } from "@/components/warp-card";
import { SearchBar } from "@/components/search-bar";
import { 
  FileTextIcon, 
  CodeIcon, 
  GearIcon, 
  RocketIcon,
  PersonIcon,
  GitHubLogoIcon,
  TwitterLogoIcon,
  DiscordLogoIcon
} from "@radix-ui/react-icons";
import { AnyWarpDriveObject } from "@/types";
import { useState } from "react";

// Sample data - will be replaced with real data later
const featuredItems: AnyWarpDriveObject[] = [
  {
    id: "1",
    type: "workflow",
    name: "Git Status with Enhanced Output",
    description: "Enhanced git status command that shows detailed information about your repository state, including stash count and ahead/behind status.",
    tags: ["git", "version-control", "development"],
    author: { name: "John Doe" },
    created_at: "2024-08-15T10:00:00Z",
    updated_at: "2024-08-15T10:00:00Z",
    warp_drive_url: "https://drive.warp.dev/workflows/git-status-enhanced",
    visibility: "public",
    command: "git status --porcelain -b",
    arguments: [],
    shells: ["zsh", "bash"],
  },
  {
    id: "2",
    type: "notebook",
    name: "Docker Container Management",
    description: "A comprehensive guide to managing Docker containers with common commands and best practices for development workflows.",
    tags: ["docker", "containers", "devops"],
    author: { name: "Jane Smith" },
    created_at: "2024-08-14T15:30:00Z",
    updated_at: "2024-08-16T09:15:00Z",
    warp_drive_url: "https://drive.warp.dev/notebooks/docker-management",
    visibility: "public",
    content: "# Docker Container Management\n\nThis notebook covers essential Docker commands...",
    blocks: [],
  },
  {
    id: "3",
    type: "prompt",
    name: "Code Review Assistant",
    description: "An AI prompt template for conducting thorough code reviews, focusing on best practices, security, and performance.",
    tags: ["ai", "code-review", "development"],
    author: { name: "Alex Chen" },
    created_at: "2024-08-13T12:00:00Z",
    updated_at: "2024-08-17T14:20:00Z",
    warp_drive_url: "https://drive.warp.dev/prompts/code-review-assistant",
    visibility: "public",
    prompt_text: "Please review the following code for...",
  },
];

const stats = [
  { label: "Total Objects", value: "1,284" },
  { label: "Contributors", value: "327" },
  { label: "Downloads", value: "45.2K" },
  { label: "Stars", value: "892" },
];

const features = [
  {
    icon: <FileTextIcon className="h-8 w-8" />,
    title: "AI Prompts",
    description: "Curated collection of AI prompts for development, debugging, and code generation."
  },
  {
    icon: <CodeIcon className="h-8 w-8" />,
    title: "Interactive Notebooks",
    description: "Step-by-step guides and runbooks with executable code blocks and documentation."
  },
  {
    icon: <GearIcon className="h-8 w-8" />,
    title: "Custom Workflows",
    description: "Automated command sequences and scripts to streamline your development workflow."
  },
  {
    icon: <PersonIcon className="h-8 w-8" />,
    title: "Community Driven",
    description: "Built by developers, for developers. Contribute your own workflows and discover others."
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (query: string) => {
    if (query.trim()) {
      // Navigate to browse page with search query as URL parameter
      window.location.href = `/browse?q=${encodeURIComponent(query.trim())}`;
    } else {
      // If empty query, just navigate to browse page
      window.location.href = '/browse';
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative px-6 lg:px-8">
        <div className="mx-auto max-w-4xl py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              Warp Community Collection
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto">
              Discover, share, and contribute to a growing collection of Warp Drive objects. 
              Find AI prompts, interactive notebooks, custom workflows, and more from the community.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/browse">
                  <RocketIcon className="mr-2 h-4 w-4" />
                  Explore Collection
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/submit">
                  Share Your Work
                </Link>
              </Button>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="mt-16 max-w-2xl mx-auto">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearchSubmit}
              placeholder="Search for prompts, notebooks, workflows..."
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 py-16">
        <div className="container px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="container px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to supercharge your terminal</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Access a comprehensive collection of community-created content designed to enhance your Warp experience.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Card key={index} className="border-border/50">
                  <CardHeader>
                    <div className="mb-2 text-primary">{feature.icon}</div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="bg-muted/50 py-24 sm:py-32">
        <div className="container px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured from the Community</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Discover popular and trending Warp Drive objects created by our community members.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-6xl">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {featuredItems.map((item) => (
                <WarpCard 
                  key={item.id} 
                  item={item} 
                  onSelect={() => window.open(item.warp_drive_url, '_blank')} 
                />
              ))}
            </div>
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/browse">
                View All Objects
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="container px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to contribute?</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Share your own Warp Drive objects with the community and help others discover powerful workflows.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg">
                <Link href="/submit">
                  Submit Your Work
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="https://docs.warp.dev" target="_blank" rel="noopener noreferrer">
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container px-6 py-12 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            <div className="col-span-2 lg:col-span-1">
              <div className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                Warp Community
              </div>
              <p className="text-sm text-muted-foreground">
                A community-driven platform for sharing and discovering Warp Drive objects.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Explore</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/browse" className="hover:text-foreground">Browse All</Link></li>
                <li><Link href="/browse?type=workflow" className="hover:text-foreground">Workflows</Link></li>
                <li><Link href="/browse?type=notebook" className="hover:text-foreground">Notebooks</Link></li>
                <li><Link href="/browse?type=prompt" className="hover:text-foreground">Prompts</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Community</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/submit" className="hover:text-foreground">Submit Content</Link></li>
                <li><Link href="/about" className="hover:text-foreground">About</Link></li>
                <li><a href="https://discord.com/invite/warpdotdev" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Discord</a></li>
                <li><a href="https://github.com/warpdotdev" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Connect</h3>
              <div className="flex space-x-4">
                <a href="https://github.com/warpdotdev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                  <GitHubLogoIcon className="h-5 w-5" />
                </a>
                <a href="https://twitter.com/warpdotdev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                  <TwitterLogoIcon className="h-5 w-5" />
                </a>
                <a href="https://discord.com/invite/warpdotdev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                  <DiscordLogoIcon className="h-5 w-5" />
                </a>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Built with ❤️ by the community
              </p>
            </div>
          </div>
          <div className="mt-8 border-t pt-8">
            <p className="text-xs text-muted-foreground text-center">
              © 2024 Warp Community. This project is not officially affiliated with Warp.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
