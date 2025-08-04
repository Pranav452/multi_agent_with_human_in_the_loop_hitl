import * as vscode from 'vscode';

interface MemoryEntry {
    id: string;
    type: string;
    content: any;
    timestamp: number;
}

class MemorySystem {
    private globalState: vscode.Memento;
    private workspaceState: vscode.Memento;
    private memoryKey: string = 'persistentMemory';

    constructor(context: vscode.ExtensionContext) {
        this.globalState = context.globalState;
        this.workspaceState = context.workspaceState;
    }

    async rememberFact(fact: any, type: string = 'fact'): Promise<void> {
        const memory = await this.getMemory();
        const id = this.generateId();
        const entry: MemoryEntry = {
            id,
            type,
            content: fact,
            timestamp: Date.now()
        };
        memory.push(entry);
        await this.saveMemory(memory);
    }

    async recallMemory(query: string, limit: number = 5): Promise<MemoryEntry[]> {
        const memory = await this.getMemory();
        // Simple relevance filter: check if query is in content string
        const results = memory.filter(entry => {
            if (typeof entry.content === 'string') {
                return entry.content.toLowerCase().includes(query.toLowerCase());
            }
            return false;
        });
        // Sort by timestamp descending
        results.sort((a, b) => b.timestamp - a.timestamp);
        return results.slice(0, limit);
    }

    async updateMemory(id: string, newContent: any): Promise<boolean> {
        const memory = await this.getMemory();
        const index = memory.findIndex(entry => entry.id === id);
        if (index !== -1) {
            memory[index].content = newContent;
            await this.saveMemory(memory);
            return true;
        }
        return false;
    }

    private async getMemory(): Promise<MemoryEntry[]> {
        const memory = this.workspaceState.get<MemoryEntry[]>(this.memoryKey);
        return memory || [];
    }

    private async saveMemory(memory: MemoryEntry[]): Promise<void> {
        await this.workspaceState.update(this.memoryKey, memory);
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}

export function activate(context: vscode.ExtensionContext) {
    const memorySystem = new MemorySystem(context);

    context.subscriptions.push(
        vscode.commands.registerCommand('extension.rememberFact', async () => {
            const fact = await vscode.window.showInputBox({ prompt: 'Enter the fact or information to remember' });
            if (fact) {
                await memorySystem.rememberFact(fact);
                vscode.window.showInformationMessage('Fact remembered.');
            }
        }),

        vscode.commands.registerCommand('extension.recallMemory', async () => {
            const query = await vscode.window.showInputBox({ prompt: 'Enter query to recall relevant memories' });
            if (query) {
                const results = await memorySystem.recallMemory(query);
                if (results.length === 0) {
                    vscode.window.showInformationMessage('No relevant memories found.');
                } else {
                    const items = results.map(entry => `${entry.content} (at ${new Date(entry.timestamp).toLocaleString()})`);
                    vscode.window.showQuickPick(items, { canPickMany: false, placeHolder: 'Relevant memories' });
                }
            }
        }),

        vscode.commands.registerCommand('extension.updateMemory', async () => {
            const id = await vscode.window.showInputBox({ prompt: 'Enter the ID of the memory to update' });
            if (id) {
                const newContent = await vscode.window.showInputBox({ prompt: 'Enter new content for the memory' });
                if (newContent) {
                    const success = await memorySystem.updateMemory(id, newContent);
                    if (success) {
                        vscode.window.showInformationMessage('Memory updated.');
                    } else {
                        vscode.window.showErrorMessage('Memory ID not found.');
                    }
                }
            }
        })
    );
}

export function deactivate() {}