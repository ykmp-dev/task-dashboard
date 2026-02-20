export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
  completedAt?: string;
}

export interface DailyReport {
  date: string;
  completedTasks: Task[];
  inProgressTasks: Task[];
  tomorrowPlans: string[];
  notes: string;
  externalData: {
    unreadEmails: number;
    githubNotifications: number;
    calendarEvents: number;
  };
}

export interface DashboardStats {
  totalTasks: number;
  completedToday: number;
  inProgress: number;
  overdue: number;
  completionRate: number;
}
