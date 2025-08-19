"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  FileTextIcon, 
  CodeIcon, 
  GearIcon, 
  ArchiveIcon,
  Cross2Icon,
  MixerHorizontalIcon
} from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"
import { FilterTabsProps, WarpDriveObjectType } from "@/types"

const typeConfig = {
  prompt: { icon: FileTextIcon, label: "Prompts" },
  notebook: { icon: CodeIcon, label: "Notebooks" },
  workflow: { icon: GearIcon, label: "Workflows" },
  folder: { icon: ArchiveIcon, label: "Folders" },
}

export function FilterTabs({
  selectedTypes,
  onTypesChange,
  selectedTags,
  onTagsChange,
  availableTags,
  className
}: FilterTabsProps) {
  const [showAllFilters, setShowAllFilters] = React.useState(false)
  const [tagInput, setTagInput] = React.useState("")

  const toggleType = (type: WarpDriveObjectType) => {
    if (selectedTypes.includes(type)) {
      onTypesChange(selectedTypes.filter(t => t !== type))
    } else {
      onTypesChange([...selectedTypes, type])
    }
  }

  const addTag = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      onTagsChange([...selectedTags, tag])
    }
  }

  const removeTag = (tag: string) => {
    onTagsChange(selectedTags.filter(t => t !== tag))
  }

  const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim()) {
      addTag(tagInput.trim().toLowerCase())
      setTagInput("")
      e.preventDefault()
    }
  }

  const clearAllFilters = () => {
    onTypesChange([])
    onTagsChange([])
  }

  const hasActiveFilters = selectedTypes.length > 0 || selectedTags.length > 0

  return (
    <div className={cn("space-y-4", className)}>
      {/* Type Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Type:</span>
        {Object.entries(typeConfig).map(([type, config]) => {
          const Icon = config.icon
          const isSelected = selectedTypes.includes(type as WarpDriveObjectType)
          
          return (
            <Button
              key={type}
              variant={isSelected ? "default" : "outline"}
              size="sm"
              onClick={() => toggleType(type as WarpDriveObjectType)}
              className="h-8"
            >
              <Icon className="mr-1.5 h-3 w-3" />
              {config.label}
            </Button>
          )
        })}
        
        {hasActiveFilters && (
          <>
            <div className="w-px h-4 bg-border" />
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="h-8 text-muted-foreground hover:text-foreground"
            >
              <Cross2Icon className="mr-1.5 h-3 w-3" />
              Clear all
            </Button>
          </>
        )}
      </div>

      {/* Advanced Filters Toggle */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAllFilters(!showAllFilters)}
          className="h-8 text-muted-foreground hover:text-foreground"
        >
          <MixerHorizontalIcon className="mr-1.5 h-3 w-3" />
          {showAllFilters ? "Hide" : "Show"} filters
        </Button>
      </div>

      {/* Advanced Filters */}
      {showAllFilters && (
        <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
          {/* Tag Filters */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Tags:</label>
            <Input
              placeholder="Add tag and press Enter..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagInputKeyDown}
              className="h-8"
            />
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {selectedTags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="cursor-pointer hover:bg-secondary/80"
                    onClick={() => removeTag(tag)}
                  >
                    {tag}
                    <Cross2Icon className="ml-1 h-3 w-3" />
                  </Badge>
                ))}
              </div>
            )}
            
            {/* Suggested Tags */}
            {availableTags.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs text-muted-foreground">Popular tags:</span>
                <div className="flex flex-wrap gap-1">
                  {availableTags
                    .filter(tag => !selectedTags.includes(tag))
                    .slice(0, 10)
                    .map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="cursor-pointer hover:bg-accent"
                        onClick={() => addTag(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>Active filters:</span>
          {selectedTypes.map((type) => (
            <Badge key={type} variant="secondary" className="text-xs">
              {typeConfig[type].label}
            </Badge>
          ))}
          {selectedTags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              #{tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
