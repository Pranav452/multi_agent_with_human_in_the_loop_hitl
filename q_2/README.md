# Human-in-the-Loop AI Assistant Extension

This VS Code extension integrates human-in-the-loop (HIL) workflows and intelligent task planning to facilitate collaborative AI-assisted development. It provides approval UI components, HIL integration points, task planning interfaces, and execution control features to ensure seamless human oversight and efficient automation.

## Features

- **Approval UI Components**
  - Interactive approval/rejection buttons with contextual actions
  - Visual diff viewer for proposed code changes
  - Side-by-side comparison display

- **HIL Integration in LangGraph**
  - File change approval gates
  - Plan approval checkpoints before execution
  - User confirmation prompts for destructive operations

- **Task Planning System**
  - Complex task decomposition into manageable steps
  - Interactive to-do lists with real-time progress indicators
  - Dynamic status updates

- **Execution Control**
  - Workflow management with task interruption and pausing
  - Resume from checkpoints
  - Error handling and recovery mechanisms

## Installation

1. Download the ZIP package or clone the repository.
2. Open VS Code and navigate to the Extensions view.
3. Click on "Install from VSIX" or "Load Unpacked" and select the extension folder.

## Usage

- Trigger approval workflows via the approval UI components.
- Use the task planning interface to decompose and monitor tasks.
- Control execution flow with pause, resume, and error recovery options.

## Development

Refer to the `src/` directory for source code, including:

- `approvalUI.ts` for approval components
- `hilWorkflow.ts` for HIL workflow nodes
- `taskPlanner.ts` for task planning logic
- `executionController.ts` for workflow management

## Contributing

Contributions are welcome! Please fork the repository, create a feature branch, and submit a pull request.

## License

MIT License. See `LICENSE` for details.

## Contact

For questions or support, open an issue in the GitHub repository.