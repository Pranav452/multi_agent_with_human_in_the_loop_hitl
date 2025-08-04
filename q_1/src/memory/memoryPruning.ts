// src/memory/memoryPruning.ts

/**
 * Memory pruning module
 * Implements an intelligent pruning system to manage memory relevance and optimize storage.
 */

import { MemoryEntry } from './memoryTypes';

/**
 * Prunes the memory array based on relevance scores and maximum allowed entries.
 * @param memory - Array of MemoryEntry objects.
 * @param maxEntries - Maximum number of memory entries to retain.
 * @param relevanceThreshold - Minimum relevance score to keep an entry.
 * @returns Pruned array of MemoryEntry objects.
 */
export function pruneMemory(
  memory: MemoryEntry[],
  maxEntries: number = 100,
  relevanceThreshold: number = 0.2
): MemoryEntry[] {
  // Filter out entries below relevance threshold
  const relevantMemory = memory.filter(entry => entry.relevance >= relevanceThreshold);

  // Sort entries by relevance descending
  relevantMemory.sort((a, b) => b.relevance - a.relevance);

  // Limit to maxEntries
  const prunedMemory = relevantMemory.slice(0, maxEntries);

  return prunedMemory;
}

/**
 * Example usage:
 * const prunedMemory = pruneMemory(currentMemory, 50, 0.3);
 */

export default pruneMemory;