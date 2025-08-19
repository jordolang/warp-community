"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { toast } from "sonner"

type ObjectType = 'workflow' | 'notebook' | 'prompt' | 'folder'

interface FormData {
  type: ObjectType | ''
  name: string
  description: string
  tags: string[]
  author: string
  warp_drive_url: string
  // Type-specific fields
  command?: string
  prompt_text?: string
  content?: string
}

const initialFormData: FormData = {
  type: '',
  name: '',
  description: '',
  tags: [],
  author: '',
  warp_drive_url: '',
}

const objectTypes = [
  {
    id: 'workflow' as ObjectType,
    name: 'Workflow',
    icon: '⚙️',
    description: 'Command sequences and automation scripts'
  },
  {
    id: 'notebook' as ObjectType,
    name: 'Notebook',
    icon: '📓',
    description: 'Interactive guides with runnable code'
  },
  {
    id: 'prompt' as ObjectType,
    name: 'AI Prompt',
    icon: '🤖',
    description: 'Templates for AI-assisted development'
  },
  {
    id: 'folder' as ObjectType,
    name: 'Folder',
    icon: '📁',
    description: 'Organized collections of objects'
  }
]

export default function SubmitPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [tagInput, setTagInput] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.type) newErrors.type = 'Please select an object type'
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.author.trim()) newErrors.author = 'Author name is required'
    if (formData.tags.length === 0) newErrors.tags = 'At least one tag is required'
    
    // Type-specific validation
    if (formData.type === 'workflow' && !formData.command?.trim()) {
      newErrors.command = 'Command is required for workflows'
    }
    if (formData.type === 'prompt' && !formData.prompt_text?.trim()) {
      newErrors.prompt_text = 'Prompt text is required for AI prompts'
    }
    if (formData.type === 'notebook' && !formData.content?.trim()) {
      newErrors.content = 'Content is required for notebooks'
    }

    // URL validation
    if (formData.warp_drive_url && !isValidUrl(formData.warp_drive_url)) {
      newErrors.warp_drive_url = 'Please enter a valid URL'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error('Please fix the errors before submitting')
      return
    }

    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // For demo purposes, just show success
      setShowSuccess(true)
      toast.success('Your submission has been received! Thank you for contributing.')
      
      // Reset form
      setFormData(initialFormData)
      setTagInput('')
      setErrors({})
      
    } catch (error) {
      toast.error('An error occurred while submitting. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim().toLowerCase())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim().toLowerCase()]
      }))
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  if (showSuccess) {
    return (
      <div className="container px-6 py-8 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
              <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Submission Received!</h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Thank you for contributing to the Warp Community. Your submission is under review.
            </p>
          </div>
          
          <div className="flex justify-center gap-4">
            <Button onClick={() => setShowSuccess(false)}>
              Submit Another
            </Button>
            <Button variant="outline" asChild>
              <Link href="/browse">Browse Collection</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container px-6 py-8 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Submit Your Work</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Share your Warp Drive objects with the community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Object Type Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Object Type</CardTitle>
              <CardDescription>
                Choose the type of Warp Drive object you want to submit
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {objectTypes.map((type) => (
                  <Card 
                    key={type.id}
                    className={`cursor-pointer border-2 transition-colors hover:border-primary/50 ${
                      formData.type === type.id ? 'border-primary bg-primary/5' : ''
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, type: type.id }))}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <span>{type.icon}</span>
                        {type.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {type.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {errors.type && <p className="text-sm text-red-500 mt-2">{errors.type}</p>}
            </CardContent>
          </Card>

          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Provide essential details about your object
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium">Name *</label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter a descriptive name"
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <label htmlFor="author" className="text-sm font-medium">Author *</label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="Your name"
                    className={errors.author ? 'border-red-500' : ''}
                  />
                  {errors.author && <p className="text-sm text-red-500 mt-1">{errors.author}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="description" className="text-sm font-medium">Description *</label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this object does and when to use it"
                  rows={3}
                  className={`w-full px-3 py-2 border border-input bg-background rounded-md text-sm ${errors.description ? 'border-red-500' : ''}`}
                />
                {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description}</p>}
              </div>

              <div>
                <label htmlFor="warp_drive_url" className="text-sm font-medium">Warp Drive URL (Optional)</label>
                <Input
                  id="warp_drive_url"
                  value={formData.warp_drive_url}
                  onChange={(e) => setFormData(prev => ({ ...prev, warp_drive_url: e.target.value }))}
                  placeholder="https://drive.warp.dev/..."
                  className={errors.warp_drive_url ? 'border-red-500' : ''}
                />
                {errors.warp_drive_url && <p className="text-sm text-red-500 mt-1">{errors.warp_drive_url}</p>}
              </div>

              {/* Tags */}
              <div>
                <label htmlFor="tags" className="text-sm font-medium">Tags *</label>
                <div className="flex gap-2 mb-2">
                  <Input
                    id="tags"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add tags (press Enter to add)"
                    className={errors.tags ? 'border-red-500' : ''}
                  />
                  <Button type="button" onClick={addTag} variant="outline">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <button 
                        type="button" 
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-destructive"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
                {errors.tags && <p className="text-sm text-red-500 mt-1">{errors.tags}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Type-specific content */}
          {formData.type === 'workflow' && (
            <Card>
              <CardHeader>
                <CardTitle>Workflow Details</CardTitle>
                <CardDescription>
                  Provide the command or script for your workflow
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div>
                  <label htmlFor="command" className="text-sm font-medium">Command *</label>
                  <textarea
                    id="command"
                    value={formData.command || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, command: e.target.value }))}
                    placeholder="#!/bin/bash\necho 'Your workflow commands here'"
                    rows={8}
                    className={`w-full px-3 py-2 border border-input bg-background rounded-md text-sm font-mono ${errors.command ? 'border-red-500' : ''}`}
                  />
                  {errors.command && <p className="text-sm text-red-500 mt-1">{errors.command}</p>}
                </div>
              </CardContent>
            </Card>
          )}

          {formData.type === 'prompt' && (
            <Card>
              <CardHeader>
                <CardTitle>AI Prompt Details</CardTitle>
                <CardDescription>
                  Provide the prompt text for AI interactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div>
                  <label htmlFor="prompt_text" className="text-sm font-medium">Prompt Text *</label>
                  <textarea
                    id="prompt_text"
                    value={formData.prompt_text || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, prompt_text: e.target.value }))}
                    placeholder="Your AI prompt template here..."
                    rows={6}
                    className={`w-full px-3 py-2 border border-input bg-background rounded-md text-sm ${errors.prompt_text ? 'border-red-500' : ''}`}
                  />
                  {errors.prompt_text && <p className="text-sm text-red-500 mt-1">{errors.prompt_text}</p>}
                </div>
              </CardContent>
            </Card>
          )}

          {formData.type === 'notebook' && (
            <Card>
              <CardHeader>
                <CardTitle>Notebook Content</CardTitle>
                <CardDescription>
                  Provide the markdown content for your interactive notebook
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div>
                  <label htmlFor="content" className="text-sm font-medium">Content *</label>
                  <textarea
                    id="content"
                    value={formData.content || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                    placeholder="# Your Notebook Title\n\nYour markdown content here..."
                    rows={10}
                    className={`w-full px-3 py-2 border border-input bg-background rounded-md text-sm ${errors.content ? 'border-red-500' : ''}`}
                  />
                  {errors.content && <p className="text-sm text-red-500 mt-1">{errors.content}</p>}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Submit Button */}
          <div className="flex justify-center gap-4">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit for Review'}
            </Button>
            <Button type="button" variant="outline" size="lg" asChild>
              <Link href="/docs/contributing">View Guidelines</Link>
            </Button>
          </div>
        </form>

        {/* Help Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Check out our comprehensive guides and examples to create high-quality submissions.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href="/docs/guides">Usage Guides</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/docs/contributing">Contributing Guidelines</Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/docs/api">API Reference</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
