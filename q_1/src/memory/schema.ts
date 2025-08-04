// src/memory/schema.ts

// Define interfaces for structured memory data models

// Metadata about the project
export interface ProjectMetadata {
  projectId: string;
  projectName: string;
  description?: string;
  createdAt: Date;
  lastUpdated?: Date;
}

// User preferences and interaction patterns
export interface UserPreferences {
  theme: 'light' | 'dark';
  language: string;
  preferredCodingStyle?: string;
  [key: string]: any; // Additional preferences
}

// Code patterns and conventions
export interface CodePattern {
  patternId: string;
  description: string;
  codeSnippet: string;
  tags?: string[];
  lastUsed?: Date;
}

// General memory entry
export interface MemoryEntry {
  id: string;
  type: 'fact' | 'preference' | 'pattern';
  content: any;
  timestamp: Date;
  context?: string;
}

// Aggregate schema for the memory system
export interface MemorySchema {
  projectMetadata: ProjectMetadata;
  userPreferences: UserPreferences;
  codePatterns: CodePattern[];
  facts: MemoryEntry[];
}