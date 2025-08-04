// src/hilWorkflowNodes.ts

// Import necessary modules and types
import { WorkflowNode, ApprovalNode, PlanNode, ExecutionNode } from './workflowTypes';

// Approval UI Components
export class ApprovalUI {
  static createApprovalButton(label: string, onClick: () => void): HTMLButtonElement {
    const button = document.createElement('button');
    button.innerText = label;
    button.className = 'approval-button';
    button.onclick = onClick;
    return button;
  }

  static createDiffViewer(diffContent: string): HTMLElement {
    const container = document.createElement('div');
    container.className = 'diff-viewer';

    const pre = document.createElement('pre');
    pre.innerText = diffContent;
    container.appendChild(pre);

    return container;
  }

  static createComparisonDisplay(leftContent: string, rightContent: string): HTMLElement {
    const container = document.createElement('div');
    container.className = 'comparison-display';

    const leftDiv = document.createElement('div');
    leftDiv.className = 'diff-side';
    leftDiv.innerText = leftContent;

    const rightDiv = document.createElement('div');
    rightDiv.className = 'diff-side';
    rightDiv.innerText = rightContent;

    container.appendChild(leftDiv);
    container.appendChild(rightDiv);

    return container;
  }
}

// Human-in-the-Loop Integration Nodes
export class HILFileChangeApprovalNode extends WorkflowNode {
  constructor() {
    super('FileChangeApproval');
  }

  async execute(fileChanges: string): Promise<boolean> {
    // Display approval UI
    const approvalButton = ApprovalUI.createApprovalButton('Approve Changes', () => {
      // Logic for approval
    });
    const rejectButton = ApprovalUI.createApprovalButton('Reject Changes', () => {
      // Logic for rejection
    });

    // Show diff viewer
    const diffViewer = ApprovalUI.createDiffViewer(fileChanges);

    // Append to DOM or modal
    document.body.appendChild(diffViewer);
    document.body.appendChild(approvalButton);
    document.body.appendChild(rejectButton);

    // Wait for user decision
    return new Promise((resolve) => {
      approvalButton.onclick = () => {
        // Remove UI
        diffViewer.remove();
        approvalButton.remove();
        rejectButton.remove();
        resolve(true);
      };
      rejectButton.onclick = () => {
        diffViewer.remove();
        approvalButton.remove();
        rejectButton.remove();
        resolve(false);
      };
    });
  }
}

export class HILPlanApprovalNode extends WorkflowNode {
  constructor() {
    super('PlanApproval');
  }

  async execute(planDescription: string): Promise<boolean> {
    // Display plan for approval
    const approvalButton = ApprovalUI.createApprovalButton('Approve Plan', () => {});
    const rejectButton = ApprovalUI.createApprovalButton('Reject Plan', () => {});

    // Show plan details
    const planDisplay = document.createElement('div');
    planDisplay.className = 'plan-display';
    planDisplay.innerText = planDescription;

    document.body.appendChild(planDisplay);
    document.body.appendChild(approvalButton);
    document.body.appendChild(rejectButton);

    return new Promise((resolve) => {
      approvalButton.onclick = () => {
        planDisplay.remove();
        approvalButton.remove();
        rejectButton.remove();
        resolve(true);
      };
      rejectButton.onclick = () => {
        planDisplay.remove();
        approvalButton.remove();
        rejectButton.remove();
        resolve(false);
      };
    });
  }
}

// Task Planning System
export class TaskPlanner {
  static decomposeTask(taskDescription: string): string[] {
    // Placeholder for complex decomposition logic
    // For example, split into steps based on delimiters or NLP
    return taskDescription.split('.').map(step => step.trim()).filter(step => step.length > 0);
  }

  static createInteractiveToDoList(steps: string[]): HTMLElement {
    const listContainer = document.createElement('div');
    listContainer.className = 'todo-list';

    steps.forEach((step, index) => {
      const item = document.createElement('div');
      item.className = 'todo-item';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `step-${index}`;

      const label = document.createElement('label');
      label.htmlFor = `step-${index}`;
      label.innerText = step;

      item.appendChild(checkbox);
      item.appendChild(label);
      listContainer.appendChild(item);
    });

    return listContainer;
  }

  static createProgressIndicator(totalSteps: number): HTMLElement {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-indicator';

    const progressBar = document.createElement('progress');
    progressBar.max = totalSteps;
    progressBar.value = 0;

    progressContainer.appendChild(progressBar);
    return progressContainer;
  }
}

// Execution Control
export class WorkflowExecutionController {
  private isPaused: boolean = false;
  private currentStep: number = 0;
  private totalSteps: number = 0;
  private steps: string[] = [];

  constructor(steps: string[]) {
    this.steps = steps;
    this.totalSteps = steps.length;
  }

  async executeWorkflow() {
    for (this.currentStep = 0; this.currentStep < this.totalSteps; this.currentStep++) {
      if (this.isPaused) {
        await this.waitUntilResumed();
      }
      try {
        await this.executeStep(this.steps[this.currentStep]);
        this.updateProgress();
      } catch (error) {
        this.handleError(error);
        break;
      }
    }
  }

  pause() {
    this.isPaused = true;
  }

  resume() {
    this.isPaused = false;
    if (this.resumeResolver) {
      this.resumeResolver();
    }
  }

  private waitUntilResumed(): Promise<void> {
    return new Promise((resolve) => {
      this.resumeResolver = resolve;
    });
  }

  private resumeResolver?: () => void;

  private async executeStep(step: string): Promise<void> {
    // Placeholder for executing each step
    // Could involve calling APIs, running scripts, etc.
    console.log(`Executing step: ${step}`);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate delay
  }

  private updateProgress() {
    // Update progress indicator UI
    const progressElements = document.querySelectorAll('progress');
    progressElements.forEach((progress) => {
      (progress as HTMLProgressElement).value = this.currentStep + 1;
    });
  }

  private handleError(error: any) {
    // Error handling logic
    console.error('Workflow execution error:', error);
    alert('An error occurred during workflow execution.');
  }
}