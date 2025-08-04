import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    // Register command to request approval before file modifications
    const approveFileChange = vscode.commands.registerCommand('hilApprove.modifyFile', async (uri: vscode.Uri) => {
        const approval = await showApprovalUI(uri);
        if (approval) {
            // Proceed with file modification
            await vscode.workspace.fs.writeFile(uri, Buffer.from('Modified content'));
            vscode.window.showInformationMessage(`File ${uri.fsPath} has been modified after approval.`);
        } else {
            vscode.window.showWarningMessage(`Modification to ${uri.fsPath} was rejected.`);
        }
    });

    // Register command to show visual diff of proposed changes
    const showDiff = vscode.commands.registerCommand('hilShow.diff', async (originalUri: vscode.Uri, proposedUri: vscode.Uri) => {
        const originalDoc = await vscode.workspace.openTextDocument(originalUri);
        const proposedDoc = await vscode.workspace.openTextDocument(proposedUri);
        vscode.commands.executeCommand('vscode.diff', originalUri, proposedUri, 'Proposed Changes');
    });

    // Register command for task planning interface
    const startPlanning = vscode.commands.registerCommand('hilStart.planning', () => {
        const panel = vscode.window.createWebviewPanel(
            'taskPlanning',
            'AI Task Planning',
            vscode.ViewColumn.One,
            {
                enableScripts: true
            }
        );

        panel.webview.html = getPlanningHtml();
    });

    // Register command for execution control
    const controlWorkflow = vscode.commands.registerCommand('hilControl.workflow', async () => {
        const options: vscode.QuickPickOptions = {
            canPickMany: false,
            placeHolder: 'Select an action'
        };
        const actions = ['Pause Workflow', 'Resume Workflow', 'Interrupt Workflow', 'Recover from Error'];
        const selection = await vscode.window.showQuickPick(actions, options);
        if (selection) {
            vscode.window.showInformationMessage(`Selected action: ${selection}`);
            // Implement actual control logic here
        }
    });

    context.subscriptions.push(approveFileChange, showDiff, startPlanning, controlWorkflow);
}

async function showApprovalUI(uri: vscode.Uri): Promise<boolean> {
    const options: vscode.MessageItem[] = [
        { title: 'Approve' },
        { title: 'Reject' }
    ];
    const selection = await vscode.window.showInformationMessage(`Approve changes to ${uri.fsPath}?`, ...options);
    return selection?.title === 'Approve';
}

function getPlanningHtml(): string {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8"/>
            <title>Task Planning</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 10px; }
                #steps { margin-top: 20px; }
                .step { padding: 8px; border: 1px solid #ccc; margin-bottom: 5px; }
                #progress { margin-top: 20px; }
            </style>
        </head>
        <body>
            <h2>Task Planning Interface</h2>
            <button id="addStep">Add Step</button>
            <div id="steps"></div>
            <div id="progress">Progress: 0%</div>
            <script>
                const stepsContainer = document.getElementById('steps');
                const progressDiv = document.getElementById('progress');
                let steps = [];
                document.getElementById('addStep').addEventListener('click', () => {
                    const step = { description: 'New Step', status: 'Pending' };
                    steps.push(step);
                    renderSteps();
                });
                function renderSteps() {
                    stepsContainer.innerHTML = '';
                    steps.forEach((step, index) => {
                        const div = document.createElement('div');
                        div.className = 'step';
                        div.innerHTML = \`
                            <strong>Step \${index + 1}:</strong> \${step.description} <br/>
                            Status: \${step.status} <br/>
                            <button onclick="updateStatus(\${index}, 'In Progress')">Start</button>
                            <button onclick="updateStatus(\${index}, 'Completed')">Complete</button>
                        \`;
                        stepsContainer.appendChild(div);
                    });
                    updateProgress();
                }
                function updateStatus(index, status) {
                    steps[index].status = status;
                    renderSteps();
                }
                function updateProgress() {
                    const completed = steps.filter(s => s.status === 'Completed').length;
                    const total = steps.length;
                    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
                    progressDiv.innerText = \`Progress: \${percent}%\`;
                }
            </script>
        </body>
        </html>
    `;
}

export function deactivate() {}