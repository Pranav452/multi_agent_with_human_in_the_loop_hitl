// src/workflowController.ts

type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'failed' | 'paused';

interface Task {
  id: string;
  description: string;
  status: TaskStatus;
  dependencies: string[];
  execute: () => Promise<void>;
}

interface WorkflowState {
  tasks: Map<string, Task>;
  currentTaskId: string | null;
  isPaused: boolean;
  error: Error | null;
}

export class WorkflowController {
  private state: WorkflowState;

  constructor() {
    this.state = {
      tasks: new Map(),
      currentTaskId: null,
      isPaused: false,
      error: null,
    };
  }

  addTask(task: Task): void {
    this.state.tasks.set(task.id, task);
  }

  async run(): Promise<void> {
    try {
      for (const task of this.getOrderedTasks()) {
        if (this.state.isPaused) {
          await this.waitUntilResumed();
        }
        this.state.currentTaskId = task.id;
        this.updateTaskStatus(task.id, 'in_progress');
        await task.execute();
        this.updateTaskStatus(task.id, 'completed');
      }
    } catch (err) {
      this.state.error = err as Error;
      this.updateTaskStatus(this.state.currentTaskId!, 'failed');
    }
  }

  pause(): void {
    this.state.isPaused = true;
  }

  resume(): void {
    this.state.isPaused = false;
    this.notifyResumed();
  }

  async waitUntilResumed(): Promise<void> {
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        if (!this.state.isPaused) {
          clearInterval(interval);
          resolve();
        }
      }, 100);
    });
  }

  notifyResumed(): void {
    // Placeholder for event notification logic
  }

  getOrderedTasks(): Task[] {
    const ordered: Task[] = [];
    const visited = new Set<string>();

    const visit = (taskId: string) => {
      if (visited.has(taskId)) return;
      const task = this.state.tasks.get(taskId);
      if (!task) return;
      for (const depId of task.dependencies) {
        visit(depId);
      }
      visited.add(taskId);
      if (task) ordered.push(task);
    };

    for (const taskId of this.state.tasks.keys()) {
      visit(taskId);
    }

    return ordered;
  }

  updateTaskStatus(taskId: string, status: TaskStatus): void {
    const task = this.state.tasks.get(taskId);
    if (task) {
      task.status = status;
    }
  }

  getCurrentTask(): Task | null {
    if (this.state.currentTaskId) {
      return this.state.tasks.get(this.state.currentTaskId) || null;
    }
    return null;
  }

  getError(): Error | null {
    return this.state.error;
  }
}