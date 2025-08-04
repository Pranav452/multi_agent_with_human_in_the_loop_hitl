// src/memory/contextIntegration.ts

import { recallMemory, rememberFact, updateMemory } from './memoryTools';

interface Context {
  projectFacts: string[];
  userPreferences: Record<string, any>;
  codePatterns: string[];
}

/**
 * Enhances the given prompt with relevant memory context.
 * @param prompt - The original prompt to be augmented.
 * @param projectId - Identifier for the current project/session.
 * @returns The prompt augmented with memory context.
 */
export async function enhancePromptWithMemory(prompt: string, projectId: string): Promise<string> {
  // Retrieve relevant memories
  const facts = await recallMemory(projectId, 'facts');
  const preferences = await recallMemory(projectId, 'preferences');
  const codePatterns = await recallMemory(projectId, 'codePatterns');

  // Build context string
  const contextParts: string[] = [];

  if (facts && facts.length > 0) {
    contextParts.push(`Project Facts:\n${facts.join('\n')}`);
  }

  if (preferences && Object.keys(preferences).length > 0) {
    const prefs = Object.entries(preferences)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');
    contextParts.push(`User Preferences:\n${prefs}`);
  }

  if (codePatterns && codePatterns.length > 0) {
    contextParts.push(`Code Patterns:\n${codePatterns.join('\n')}`);
  }

  const contextString = contextParts.join('\n\n');

  // Combine context with original prompt
  const enhancedPrompt = `${contextString}\n\n${prompt}`;

  return enhancedPrompt;
}

/**
 * Stores new memory facts related to the project.
 * @param projectId - Identifier for the current project/session.
 * @param facts - Array of facts to remember.
 */
export async function storeProjectFacts(projectId: string, facts: string[]): Promise<void> {
  for (const fact of facts) {
    await rememberFact(projectId, 'facts', fact);
  }
}

/**
 * Updates user preferences in memory.
 * @param projectId - Identifier for the current project/session.
 * @param preferences - Preferences object to update.
 */
export async function updateUserPreferences(projectId: string, preferences: Record<string, any>): Promise<void> {
  await updateMemory(projectId, 'preferences', preferences);
}

/**
 * Stores code pattern examples.
 * @param projectId - Identifier for the current project/session.
 * @param patterns - Array of code pattern strings.
 */
export async function storeCodePatterns(projectId: string, patterns: string[]): Promise<void> {
  for (const pattern of patterns) {
    await rememberFact(projectId, 'codePatterns', pattern);
  }
}