// src/ui/diffViewer.ts

import * as vscode from 'vscode';

export class DiffViewer {
    private panel: vscode.WebviewPanel | undefined;

    constructor(private context: vscode.ExtensionContext) {}

    public showDiff(oldContent: string, newContent: string, title: string = 'Code Diff') {
        if (this.panel) {
            this.panel.reveal(vscode.ViewColumn.Beside);
        } else {
            this.panel = vscode.window.createWebviewPanel(
                'diffViewer',
                title,
                vscode.ViewColumn.Beside,
                {
                    enableScripts: true,
                    retainContextWhenHidden: true
                }
            );

            this.panel.onDidDispose(() => {
                this.panel = undefined;
            }, null, this.context.subscriptions);
        }

        this.panel.webview.html = this.getHtmlContent(oldContent, newContent);
    }

    private getHtmlContent(oldContent: string, newContent: string): string {
        const escapedOld = this.escapeHtml(oldContent);
        const escapedNew = this.escapeHtml(newContent);
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
                <title>Code Diff</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        margin: 0;
                        padding: 0;
                        display: flex;
                        height: 100vh;
                        overflow: hidden;
                    }
                    .diff-container {
                        display: flex;
                        width: 100%;
                        height: 100%;
                    }
                    .diff-pane {
                        width: 50%;
                        overflow: auto;
                        padding: 10px;
                        box-sizing: border-box;
                        font-family: monospace;
                        font-size: 14px;
                        white-space: pre;
                    }
                    .old {
                        background-color: #fdd;
                    }
                    .new {
                        background-color: #dfd;
                    }
                    .diff-line {
                        display: block;
                    }
                </style>
            </head>
            <body>
                <div class="diff-container">
                    <div class="diff-pane old" id="oldContent">${escapedOld}</div>
                    <div class="diff-pane new" id="newContent">${escapedNew}</div>
                </div>
                <script>
                    // Optional: Add syntax highlighting or diff visualization here
                </script>
            </body>
            </html>
        `;
    }

    private escapeHtml(content: string): string {
        return content
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
}