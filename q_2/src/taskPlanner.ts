// src/taskPlanner.ts

export interface Task {
    id: string;
    description: string;
    steps: Step[];
    status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'paused';
    progress: number; // 0 to 100
}

export interface Step {
    id: string;
    description: string;
    status: 'pending' | 'in_progress' | 'completed' | 'failed';
    execute: () => Promise<void>;
}

export class TaskPlanner {
    private tasks: Map<string, Task> = new Map();

    constructor() {}

    addTask(task: Task): void {
        this.tasks.set(task.id, task);
    }

    getTask(taskId: string): Task | undefined {
        return this.tasks.get(taskId);
    }

    async executeTask(taskId: string): Promise<void> {
        const task = this.tasks.get(taskId);
        if (!task) {
            throw new Error(`Task with id ${taskId} not found`);
        }
        task.status = 'in_progress';
        task.progress = 0;

        for (let i = 0; i < task.steps.length; i++) {
            const step = task.steps[i];
            try {
                step.status = 'in_progress';
                await step.execute();
                step.status = 'completed';
                task.progress = Math.round(((i + 1) / task.steps.length) * 100);
            } catch (error) {
                step.status = 'failed';
                task.status = 'failed';
                console.error(`Error executing step ${step.id}:`, error);
                return;
            }
        }
        task.status = 'completed';
        task.progress = 100;
    }

    pauseTask(taskId: string): void {
        const task = this.tasks.get(taskId);
        if (task && task.status === 'in_progress') {
            task.status = 'paused';
        }
    }

    resumeTask(taskId: string): void {
        const task = this.tasks.get(taskId);
        if (task && task.status === 'paused') {
            this.executeTask(taskId);
        }
    }

    getProgress(taskId: string): number {
        const task = this.tasks.get(taskId);
        if (!task) {
            throw new Error(`Task with id ${taskId} not found`);
        }
        return task.progress;
    }
}