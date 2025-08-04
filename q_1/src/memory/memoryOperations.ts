// src/memory/memoryOperations.ts

// Import VS Code API types
import * as vscode from 'vscode';

// Define interfaces for memory data structures
interface MemoryFact {
    id: string;
    content: string;
    timestamp: number;
    context?: string;
}

interface MemorySchema {
    projectFacts: MemoryFact[];
    userPreferences: Record<string, any>;
    codePatterns: string[];
}

// Memory class to handle storage and retrieval
export class MemorySystem {
    private context: vscode.ExtensionContext;
    private schema: MemorySchema;

    constructor(context: vscode.ExtensionContext) {
        this.context = context;
        this.schema = this.loadMemorySchema();
    }

    // Load memory schema from workspaceState or initialize
    private loadMemorySchema(): MemorySchema {
        const storedSchema = this.context.workspaceState.get<MemorySchema>('memorySchema');
        if (storedSchema) {
            return storedSchema;
        } else {
            const newSchema: MemorySchema = {
                projectFacts: [],
                userPreferences: {},
                codePatterns: []
            };
            this.saveMemorySchema(newSchema);
            return newSchema;
        }
    }

    // Save schema to workspaceState
    private saveMemorySchema(schema: MemorySchema): void {
        this.context.workspaceState.update('memorySchema', schema);
    }

    // Store a new fact into memory
    public rememberFact(content: string, context?: string): void {
        const fact: MemoryFact = {
            id: this.generateId(),
            content,
            timestamp: Date.now(),
            context
        };
        this.schema.projectFacts.push(fact);
        this.saveMemorySchema(this.schema);
    }

    // Retrieve relevant memories based on a query
    public recallMemory(query: string, limit: number = 5): MemoryFact[] {
        // Simple relevance: filter facts containing query substring (case-insensitive)
        const lowerQuery = query.toLowerCase();
        const relevantFacts = this.schema.projectFacts.filter(fact =>
            fact.content.toLowerCase().includes(lowerQuery)
        );
        // Return most recent first
        return relevantFacts.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
    }

    // Update an existing memory fact
    public updateMemory(factId: string, newContent: string): boolean {
        const fact = this.schema.projectFacts.find(f => f.id === factId);
        if (fact) {
            fact.content = newContent;
            fact.timestamp = Date.now();
            this.saveMemorySchema(this.schema);
            return true;
        }
        return false;
    }

    // Add or update user preferences
    public setUserPreference(key: string, value: any): void {
        this.schema.userPreferences[key] = value;
        this.saveMemorySchema(this.schema);
    }

    public getUserPreference(key: string): any {
        return this.schema.userPreferences[key];
    }

    // Add a code pattern
    public addCodePattern(pattern: string): void {
        if (!this.schema.codePatterns.includes(pattern)) {
            this.schema.codePatterns.push(pattern);
            this.saveMemorySchema(this.schema);
        }
    }

    // Retrieve code patterns
    public getCodePatterns(): string[] {
        return this.schema.codePatterns;
    }

    // Generate a unique ID for facts
    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}