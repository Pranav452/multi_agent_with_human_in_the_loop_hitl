// src/memory/storage.ts

import * as vscode from 'vscode';

export class MemoryStorage {
    private globalState: vscode.Memento;
    private workspaceState: vscode.Memento;

    constructor(context: vscode.ExtensionContext) {
        this.globalState = context.globalState;
        this.workspaceState = context.workspaceState;
    }

    // Store a value in global state
    public async setGlobal(key: string, value: any): Promise<void> {
        await this.globalState.update(key, value);
    }

    // Retrieve a value from global state
    public getGlobal<T>(key: string): T | undefined {
        return this.globalState.get<T>(key);
    }

    // Store a value in workspace state
    public async setWorkspace(key: string, value: any): Promise<void> {
        await this.workspaceState.update(key, value);
    }

    // Retrieve a value from workspace state
    public getWorkspace<T>(key: string): T | undefined {
        return this.workspaceState.get<T>(key);
    }

    // Remove a key from global state
    public async removeGlobal(key: string): Promise<void> {
        await this.globalState.update(key, undefined);
    }

    // Remove a key from workspace state
    public async removeWorkspace(key: string): Promise<void> {
        await this.workspaceState.update(key, undefined);
    }
}