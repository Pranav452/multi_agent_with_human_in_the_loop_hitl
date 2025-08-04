import * as vscode from 'vscode';

export class MemoryVisualizationPanel {
    public static currentPanel: MemoryVisualizationPanel | undefined;
    private readonly _panel: vscode.WebviewPanel;
    private readonly _extensionUri: vscode.Uri;
    private _disposables: vscode.Disposable[] = [];

    public static readonly viewType = 'memoryVisualization';

    public static createOrShow(extensionUri: vscode.Uri) {
        const column = vscode.window.activeTextEditor ? vscode.window.activeTextEditor.viewColumn : undefined;

        if (MemoryVisualizationPanel.currentPanel) {
            MemoryVisualizationPanel.currentPanel._panel.reveal(column);
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            MemoryVisualizationPanel.viewType,
            'Memory Visualization',
            column || vscode.ViewColumn.One,
            {
                enableScripts: true,
                localResourceRoots: [vscode.Uri.joinPath(extensionUri, 'media')]
            }
        );

        MemoryVisualizationPanel.currentPanel = new MemoryVisualizationPanel(panel, extensionUri);
    }

    private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
        this._panel = panel;
        this._extensionUri = extensionUri;

        this._update();

        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

        // Handle messages from the webview
        this._panel.webview.onDidReceiveMessage(
            message => {
                switch (message.command) {
                    case 'requestMemoryData':
                        this._provideMemoryData();
                        break;
                    case 'updateMemory':
                        this._updateMemoryEntry(message.key, message.value);
                        break;
                }
            },
            null,
            this._disposables
        );
    }

    public dispose() {
        MemoryVisualizationPanel.currentPanel = undefined;

        this._panel.dispose();

        while (this._disposables.length) {
            const disposable = this._disposables.pop();
            if (disposable) {
                disposable.dispose();
            }
        }
    }

    private _update() {
        const webview = this._panel.webview;

        this._panel.webview.html = this._getHtmlForWebview(webview);
    }

    private _getHtmlForWebview(webview: vscode.Webview): string {
        const nonce = getNonce();

        // Local path to script
        const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'media', 'memoryVisualization.js'));

        // Use a simple inline style for brevity
        const styleUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, 'media', 'memoryVisualization.css'));

        return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link href="${styleUri}" rel="stylesheet" />
<title>Memory Visualization</title>
</head>
<body>
<h1>Memory Visualization</h1>
<div id="memory-container"></div>
<script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
    }

    private _provideMemoryData() {
        // Placeholder: fetch memory data from extension context or storage
        const memoryData = [
            { key: 'Project Facts', value: 'Project initialized with version 1.0' },
            { key: 'User Preferences', value: 'Dark mode enabled' },
            { key: 'Code Patterns', value: 'Async/Await conventions' }
        ];

        this._panel.webview.postMessage({ command: 'loadMemoryData', data: memoryData });
    }

    private _updateMemoryEntry(key: string, value: string) {
        // Placeholder: update memory storage with new data
        // For demonstration, just log
        console.log(`Update memory: ${key} -> ${value}`);
        // Optionally, refresh visualization
        this._provideMemoryData();
    }
}

function getNonce() {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}