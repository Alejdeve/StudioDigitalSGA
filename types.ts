
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  role: string;
  assignee: 'Alejandro' | 'Samuel' | 'Ambos';
  tools: string;
  recommendations: string;
  deliverableRequirements?: string; // New field for specific submission instructions
  deliverable?: {
    name: string;
    type: string;
    data?: string; // Base64 data if it's an image
    url?: string;
  };
}

export interface ProjectArea {
  id: string;
  name: string;
  path: string;
  icon: string;
  responsible: string;
  description: string;
  tasks: Task[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}
