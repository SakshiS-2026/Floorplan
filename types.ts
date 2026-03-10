
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: 'Work' | 'Personal' | 'Urgent' | 'Health';
  dueDate?: string;
}

export enum Screen {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  DASHBOARD = 'DASHBOARD'
}

export interface User {
  username: string;
}
