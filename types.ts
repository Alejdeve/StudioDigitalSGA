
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
