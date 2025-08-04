// src/ui/sideBySideComparison.ts

import * as vscode from 'vscode';

export class SideBySideComparison {
    private panel: vscode.WebviewPanel | undefined;

    constructor(private context: vscode.ExtensionContext) {}

    public showDiff(oldContent: string, newContent: string) {
        if (this.panel) {
            this.panel.reveal(vscode.ViewColumn.Beside);
        } else {
            this.panel = vscode.window.createWebviewPanel(
                'sideBySideDiff',
                'Code Diff',
                vscode.ViewColumn.Beside,
                {
                    enableScripts: true,
                    retainContextWhenHidden: true
                }
            );

            this.panel.onDidDispose(() => {
                this.panel = undefined;
            }, null, this.context.subscriptions);

            this.panel.webview.html = this.getHtmlContent(oldContent, newContent);
        }
    }

    private getHtmlContent(oldContent: string, newContent: string): string {
        const escapedOld = this.escapeHtml(oldContent);
        const escapedNew = this.escapeHtml(newContent);
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <style>
                    body {
                        display: flex;
                        height: 100vh;
                        margin: 0;
                        font-family: Arial, sans-serif;
                    }
                    .diff-container {
                        display: flex;
                        width: 100%;
                        height: 100%;
                    }
                    .pane {
                        width: 50%;
                        overflow: auto;
                        padding: 10px;
                        box-sizing: border-box;
                        border: 1px solid #ccc;
                        background-color: #f9f9f9;
                        font-family: monospace;
                        white-space: pre;
                    }
                    .old {
                        background-color: #ffecec;
                    }
                    .new {
                        background-color: #eaffea;
                    }
                    /* Optional: highlight differences */
                    .diff-line {
                        padding: 2px 4px;
                    }
                </style>
            </head>
            <body>
                <div class="diff-container">
                    <div class="pane old" id="oldPane">${escapedOld}</div>
                    <div class="pane new" id="newPane">${escapedNew}</div>
                </div>
                <script>
                    // Optional: Add diff highlighting logic here
                </script>
            </body>
            </html>
        `;
    }

    private escapeHtml(unsafe: string): string {
        return unsafe.replace(/[&<>"']/g, (match) => {
            switch (match) {
                case '&': return '&amp;';
                case '<': return '&lt;';
                case '>': return '&gt;';
                case '"': return '&quot;';
                case "'": return '&#39;';
                default: return match;
            }
        });
    }
}