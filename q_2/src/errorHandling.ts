// src/errorHandling.ts

export class WorkflowError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'WorkflowError';
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class ApprovalError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ApprovalError';
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class ExecutionError extends Error {
    constructor(message: string, public readonly step?: string) {
        super(message);
        this.name = 'ExecutionError';
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export function handleError(error: Error): void {
    if (error instanceof WorkflowError) {
        console.error(`Workflow Error: ${error.message}`);
    } else if (error instanceof ApprovalError) {
        console.warn(`Approval Needed: ${error.message}`);
    } else if (error instanceof ExecutionError) {
        console.error(`Execution Error at step ${error.step ?? 'unknown'}: ${error.message}`);
    } else {
        console.error(`Unexpected Error: ${error.message}`);
    }
}