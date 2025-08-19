"use client"

import * as React from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  FileTextIcon, 
  CodeIcon, 
  GearIcon, 
  ArchiveIcon,
  ExternalLinkIcon,
  PersonIcon
} from "@radix-ui/react-icons"
import { WarpCardProps, WarpDriveObjectType } from "@/types"
import { cn } from "@/lib/utils"

const getTypeIcon = (type: WarpDriveObjectType) => {
  switch (type) {
    case 'prompt':
      return <FileTextIcon className="h-4 w-4" />
    case 'notebook':
      return <CodeIcon className="h-4 w-4" />
    case 'workflow':
      return <GearIcon className="h-4 w-4" />
    case 'folder':
      return <ArchiveIcon className="h-4 w-4" />
    default:
      return <FileTextIcon className="h-4 w-4" />
  }
}

const getTypeColor = (type: WarpDriveObjectType) => {
  switch (type) {
    case 'prompt':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    case 'notebook':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    case 'workflow':
      return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
    case 'folder':
      return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
  }
}

export function WarpCard({
  item,
  onSelect,
  className,
  showAuthor = true,
  showTags = true,
  variant = "default"
}: WarpCardProps) {
  const handleClick = () => {
    if (onSelect) {
      onSelect(item)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (variant === "compact") {
    return (
      <Card 
        className={cn(
          "cursor-pointer transition-all hover:shadow-md hover:shadow-primary/5 border-border/50 hover:border-primary/20", 
          className
        )}
        onClick={handleClick}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {getTypeIcon(item.type)}
              <CardTitle className="text-lg line-clamp-1">{item.name}</CardTitle>
            </div>
            <Badge className={cn("shrink-0", getTypeColor(item.type))}>
              {item.type}
            </Badge>
          </div>
          <CardDescription className="line-clamp-2">
            {item.description}
          </CardDescription>
        </CardHeader>
        {showTags && item.tags.length > 0 && (
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-1">
              {item.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {item.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{item.tags.length - 3}
                </Badge>
              )}
            </div>
          </CardContent>
        )}
      </Card>
    )
  }

  return (
    <Card 
      className={cn(
        "cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/10 border-border/50 hover:border-primary/30", 
        className
      )}
      onClick={handleClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            {getTypeIcon(item.type)}
            <CardTitle className="text-xl line-clamp-2">{item.name}</CardTitle>
          </div>
          <Badge className={cn("shrink-0", getTypeColor(item.type))}>
            {item.type}
          </Badge>
        </div>
        <CardDescription className="line-clamp-3">
          {item.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        {showTags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {showAuthor && (
              <div className="flex items-center gap-1">
                <PersonIcon className="h-3 w-3" />
                <span>{item.author.name}</span>
              </div>
            )}
            <div>
              Updated {formatDate(item.updated_at)}
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            asChild
            className="shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Link 
              href={item.warp_drive_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1"
            >
              <ExternalLinkIcon className="h-3 w-3" />
              Open in Warp
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
