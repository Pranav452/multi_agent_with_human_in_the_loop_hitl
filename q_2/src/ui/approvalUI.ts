// src/ui/approvalUI.ts

import * as vscode from 'vscode';

export class ApprovalUI {
    private panel: vscode.WebviewPanel | undefined;

    constructor(private context: vscode.ExtensionContext) {}

    public showApprovalPanel() {
        if (this.panel) {
            this.panel.reveal();
            return;
        }

        this.panel = vscode.window.createWebviewPanel(
            'approvalUI',
            'Approval Workflow',
            vscode.ViewColumn.One,
            {
                enableScripts: true,
                localResourceRoots: [this.context.extensionUri]
            }
        );

        this.panel.webview.html = this.getHtmlContent();

        this.panel.onDidDispose(() => {
            this.panel = undefined;
        });
    }

    private getHtmlContent(): string {
        const nonce = this.getNonce();

        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline';" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Approval UI</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 10px;
                    }
                    .button {
                        padding: 8px 16px;
                        margin: 5px;
                        font-size: 14px;
                        cursor: pointer;
                        border: none;
                        border-radius: 4px;
                    }
                    .approve {
                        background-color: #4CAF50;
                        color: white;
                    }
                    .reject {
                        background-color: #f44336;
                        color: white;
                    }
                    #diffViewer {
                        margin-top: 15px;
                        border: 1px solid #ccc;
                        padding: 10px;
                        height: 200px;
                        overflow-y: auto;
                        background-color: #f9f9f9;
                        font-family: monospace;
                        white-space: pre;
                    }
                </style>
            </head>
            <body>
                <h2>Approval Workflow</h2>
                <div>
                    <button class="button approve" id="approveBtn">Approve</button>
                    <button class="button reject" id="rejectBtn">Reject</button>
                </div>
                <h3>Proposed Changes</h3>
                <div id="diffViewer">Loading diff...</div>

                <script nonce="${nonce}">
                    const vscode = acquireVsCodeApi();

                    document.getElementById('approveBtn').addEventListener('click', () => {
                        vscode.postMessage({ command: 'approve' });
                    });

                    document.getElementById('rejectBtn').addEventListener('click', () => {
                        vscode.postMessage({ command: 'reject' });
                    });

                    window.addEventListener('message', event => {
                        const message = event.data;
                        if (message.command === 'updateDiff') {
                            document.getElementById('diffViewer').textContent = message.diff;
                        }
                    });

                    // Request initial diff
                    vscode.postMessage({ command: 'getDiff' });
                </script>
            </body>
            </html>
        `;
    }

    private getNonce() {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 32; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    }
}