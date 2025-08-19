"use client"

import * as React from "react"
import { useSearchParams } from 'next/navigation'
import { Suspense } from "react"
import { SearchBar } from "@/components/search-bar"
import { FilterTabs } from "@/components/filter-tabs"
import { WarpCard } from "@/components/warp-card"
import { Button } from "@/components/ui/button"
import { AnyWarpDriveObject, SearchFilters } from "@/types"
import { Skeleton } from "@/components/ui/skeleton"

// Extended sample data for demo
const allItems: AnyWarpDriveObject[] = [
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
  {
    id: "4",
    type: "workflow",
    name: "Database Backup Automation",
    description: "Automated database backup script with compression and cloud storage integration for PostgreSQL and MySQL databases.",
    tags: ["database", "backup", "automation", "postgresql", "mysql"],
    author: { name: "Sarah Wilson" },
    created_at: "2024-08-12T09:00:00Z",
    updated_at: "2024-08-18T11:30:00Z",
    warp_drive_url: "https://drive.warp.dev/workflows/database-backup",
    visibility: "public",
    command: "pg_dump -h $host -U $user $database | gzip > backup.sql.gz",
    arguments: [
      { name: "host", description: "Database host", required: true },
      { name: "user", description: "Database user", required: true },
      { name: "database", description: "Database name", required: true }
    ],
    shells: ["bash", "zsh"],
  },
  {
    id: "5",
    type: "notebook",
    name: "Kubernetes Deployment Guide",
    description: "Step-by-step guide for deploying applications to Kubernetes cluster with best practices and troubleshooting tips.",
    tags: ["kubernetes", "deployment", "devops", "containerization"],
    author: { name: "Mike Johnson" },
    created_at: "2024-08-10T14:00:00Z",
    updated_at: "2024-08-17T16:45:00Z",
    warp_drive_url: "https://drive.warp.dev/notebooks/kubernetes-deployment",
    visibility: "public",
    content: "# Kubernetes Deployment Guide\n\nThis guide covers deploying apps to K8s...",
    blocks: [],
  },
  {
    id: "6",
    type: "prompt",
    name: "API Documentation Generator",
    description: "AI prompt for generating comprehensive API documentation from code comments and endpoint definitions.",
    tags: ["api", "documentation", "ai", "openapi"],
    author: { name: "Emily Davis" },
    created_at: "2024-08-09T11:15:00Z",
    updated_at: "2024-08-16T13:20:00Z",
    warp_drive_url: "https://drive.warp.dev/prompts/api-docs-generator",
    visibility: "public",
    prompt_text: "Generate API documentation for the following endpoints...",
  }
];

// Extract all unique tags from items
const getAllTags = (items: AnyWarpDriveObject[]): string[] => {
  const tagSet = new Set<string>()
  items.forEach(item => {
    item.tags.forEach(tag => tagSet.add(tag))
  })
  return Array.from(tagSet).sort()
}

// Filter items based on search criteria
const filterItems = (items: AnyWarpDriveObject[], filters: SearchFilters): AnyWarpDriveObject[] => {
  return items.filter(item => {
    // Query filter
    if (filters.query) {
      const query = filters.query.toLowerCase()
      const matchesQuery = 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.toLowerCase().includes(query)) ||
        item.author.name.toLowerCase().includes(query)
      
      if (!matchesQuery) return false
    }

    // Type filter
    if (filters.types.length > 0 && !filters.types.includes(item.type)) {
      return false
    }

    // Tag filter
    if (filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => 
        item.tags.some(itemTag => itemTag.toLowerCase().includes(tag.toLowerCase()))
      )
      if (!hasMatchingTag) return false
    }

    return true
  })
}

function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="h-[200px] w-full rounded-lg" />
        </div>
      ))}
    </div>
  )
}

function BrowsePageContent() {
  const searchParams = useSearchParams()
  
  const [filters, setFilters] = React.useState<SearchFilters>({
    query: "",
    types: [],
    tags: [],
  })
  
  const [isLoading, setIsLoading] = React.useState(false)
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 12

  const availableTags = React.useMemo(() => getAllTags(allItems), [])
  
  const filteredItems = React.useMemo(() => {
    return filterItems(allItems, filters)
  }, [filters])

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage)

  // Initialize filters from URL parameters on mount
  React.useEffect(() => {
    const query = searchParams.get('q') || ''
    const type = searchParams.get('type')
    const tags = searchParams.get('tags')
    
    setFilters({
      query,
      types: type ? [type as "workflow" | "notebook" | "prompt" | "folder"] : [],
      tags: tags ? tags.split(',') : [],
    })
  }, [searchParams])

  // Simulate loading when filters change
  React.useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
      setCurrentPage(1) // Reset to first page when filters change
    }, 300)
    
    return () => clearTimeout(timer)
  }, [filters])

  const updateFilters = (newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  return (
    <div className="container px-6 py-8 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Browse Collection</h1>
          <p className="mt-2 text-muted-foreground">
            Discover Warp Drive objects from the community. Search, filter, and find exactly what you need.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar
            value={filters.query}
            onChange={(query) => updateFilters({ query })}
            placeholder="Search by name, description, tags, or author..."
            className="max-w-2xl"
          />
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterTabs
            selectedTypes={filters.types}
            onTypesChange={(types) => updateFilters({ types })}
            selectedTags={filters.tags}
            onTagsChange={(tags) => updateFilters({ tags })}
            availableTags={availableTags}
          />
        </div>

        {/* Results Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {isLoading ? (
              "Loading..."
            ) : (
              <>
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredItems.length)} of {filteredItems.length} results
                {filters.query && (
                  <span> for &ldquo;{filters.query}&rdquo;</span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Results Grid */}
        <div className="mb-8">
          {isLoading ? (
            <LoadingSkeleton />
          ) : paginatedItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-muted-foreground mb-4">
                No results found for your current filters.
              </div>
              <Button
                variant="outline"
                onClick={() => setFilters({ query: "", types: [], tags: [] })}
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {paginatedItems.map((item) => (
                <WarpCard
                  key={item.id}
                  item={item}
                  onSelect={() => window.open(item.warp_drive_url, '_blank')}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && !isLoading && (
          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
              if (pageNum > totalPages) return null
              
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  onClick={() => setCurrentPage(pageNum)}
                  className="w-10"
                >
                  {pageNum}
                </Button>
              )
            })}
            
            <Button
              variant="outline"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function BrowsePage() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <BrowsePageContent />
    </Suspense>
  )
}
