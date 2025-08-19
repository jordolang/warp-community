// Core Warp Drive Object Types
export type WarpDriveObjectType = 'prompt' | 'notebook' | 'workflow' | 'folder';

export interface WarpDriveAuthor {
  name: string;
  url?: string;
  avatar?: string;
}

export interface WarpDriveArgument {
  name: string;
  description: string;
  default_value?: string;
  required?: boolean;
}

// Base interface for all Warp Drive objects
export interface WarpDriveObject {
  id: string;
  name: string;
  description: string;
  tags: string[];
  author: WarpDriveAuthor;
  created_at: string;
  updated_at: string;
  type: WarpDriveObjectType;
  warp_drive_url: string;
  visibility: 'public' | 'private' | 'team';
}

// Workflow-specific interface
export interface WarpWorkflow extends WarpDriveObject {
  type: 'workflow';
  command: string;
  arguments: WarpDriveArgument[];
  shells: string[];
  source_url?: string;
}

// Notebook-specific interface  
export interface WarpNotebook extends WarpDriveObject {
  type: 'notebook';
  content: string;
  blocks: NotebookBlock[];
  language?: string;
}

export interface NotebookBlock {
  id: string;
  type: 'text' | 'code' | 'command';
  content: string;
  language?: string;
  runnable?: boolean;
}

// Prompt-specific interface
export interface WarpPrompt extends WarpDriveObject {
  type: 'prompt';
  prompt_text: string;
  context?: string;
  examples?: string[];
  model_suggestions?: string[];
}

// Folder-specific interface
export interface WarpFolder extends WarpDriveObject {
  type: 'folder';
  items: WarpDriveObject[];
  item_count: number;
}

// Union type for all Warp Drive objects
export type AnyWarpDriveObject = WarpWorkflow | WarpNotebook | WarpPrompt | WarpFolder;

// Search and Filter Types
export interface SearchFilters {
  query: string;
  types: WarpDriveObjectType[];
  tags: string[];
  author?: string;
  visibility?: ('public' | 'private' | 'team')[];
  dateRange?: {
    from?: Date;
    to?: Date;
  };
}

export interface SortOption {
  field: 'name' | 'created_at' | 'updated_at' | 'author';
  direction: 'asc' | 'desc';
}

export interface SearchResult {
  items: AnyWarpDriveObject[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// UI Component Props Types
export interface WarpCardProps {
  item: AnyWarpDriveObject;
  onSelect?: (item: AnyWarpDriveObject) => void;
  className?: string;
  showAuthor?: boolean;
  showTags?: boolean;
  variant?: 'default' | 'compact' | 'detailed';
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export interface FilterTabsProps {
  selectedTypes: WarpDriveObjectType[];
  onTypesChange: (types: WarpDriveObjectType[]) => void;
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  availableTags: string[];
  className?: string;
}

export interface NavigationProps {
  currentPath?: string;
  className?: string;
}

export interface ThemeToggleProps {
  className?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ApiSearchResponse {
  items: AnyWarpDriveObject[];
  pagination: PaginationMeta;
  filters: {
    types: { type: WarpDriveObjectType; count: number }[];
    tags: { tag: string; count: number }[];
    authors: { author: string; count: number }[];
  };
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: unknown;
}

// Loading States
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  loading: LoadingState;
  error: AppError | null;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SubmissionFormData {
  name: string;
  description: string;
  tags: string[];
  type: WarpDriveObjectType;
  content: string;
  author: {
    name: string;
    email: string;
    url?: string;
  };
}

// Toast Notification Types
export interface ToastData {
  title: string;
  description?: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// SEO Meta Types
export interface SEOMeta {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  openGraph?: {
    title: string;
    description: string;
    image?: string;
    url?: string;
  };
  twitter?: {
    card: 'summary' | 'summary_large_image';
    title: string;
    description: string;
    image?: string;
  };
}
