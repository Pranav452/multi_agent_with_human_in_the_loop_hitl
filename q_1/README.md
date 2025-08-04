# VS Code Extension with Persistent Memory System

This project enhances a VS Code extension by integrating a persistent memory system that allows the agent to remember project context and user interactions across sessions. The system is designed to store project facts, user preferences, code patterns, and more, enabling more intelligent and context-aware assistance.

---

## Features

- **Memory Schema Design**: Structured data models for project facts, user preferences, code patterns, etc.
- **Storage Implementation**: Utilizes VS Code's `globalState` and `workspaceState` APIs for persistent storage.
- **Memory Tools**:
  - `rememberFact`: Store important information with context.
  - `recallMemory`: Retrieve relevant memories based on queries.
  - `updateMemory`: Modify existing memory entries.
- **Context Integration**: Enhances prompts with memory-aware context.
- **Memory Management**: Implements pruning for relevance and optimization.

---

## Memory Schema Design

Define structured data models for:

- Project facts and metadata
- User preferences and interaction patterns
- Code conventions and patterns

---

## Storage Implementation

Use VS Code APIs:

- `context.globalState` for user-wide preferences
- `context.workspaceState` for project-specific data

---

## Memory Tools Development

Implement core functions:

```typescript
async function rememberFact(key: string, data: any): Promise<void> {
  await context.workspaceState.update(key, data);
}

async function recallMemory(query: string): Promise<any[]> {
  const allEntries = Object.entries(context.workspaceState);
  // Simple relevance check (e.g., substring match)
  return allEntries
    .filter(([key, value]) => key.includes(query) || JSON.stringify(value).includes(query))
    .map(([key, value]) => ({ key, value }));
}

async function updateMemory(key: string, newData: any): Promise<void> {
  await context.workspaceState.update(key, newData);
}
```

## Context Integration

Incorporate retrieved memories into prompts to improve agent responses.

## Memory Management

Implement pruning based on relevance scores or age to keep memory optimized.

---

## Deliverables

- Persistent memory system maintaining data across VS Code sessions
- Agent capable of recalling and applying project-specific patterns
- UI component for memory visualization and management

---

## Submission Guidelines

- Submit as ZIP or GitHub repository link
- Include documentation:
  - Memory schema design
  - API usage examples
  - UI screenshots

---

## Notes

Ensure your extension handles memory efficiently and respects user privacy. Properly document your implementation for ease of understanding and future enhancements.