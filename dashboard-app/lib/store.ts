'use client';

import { Task, DailyReport, DashboardStats } from './types';

const TASKS_KEY = 'dashboard_tasks';
const REPORTS_KEY = 'dashboard_reports';

// Tasks
export function getTasks(): Task[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(TASKS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function addTask(task: Task): void {
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
}

export function updateTask(updatedTask: Task): void {
  const tasks = getTasks();
  const index = tasks.findIndex((t) => t.id === updatedTask.id);
  if (index !== -1) {
    tasks[index] = updatedTask;
    saveTasks(tasks);
  }
}

export function deleteTask(taskId: string): void {
  const tasks = getTasks();
  const filtered = tasks.filter((t) => t.id !== taskId);
  saveTasks(filtered);
}

// Reports
export function getReports(): DailyReport[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(REPORTS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveReports(reports: DailyReport[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function getReportByDate(date: string): DailyReport | undefined {
  const reports = getReports();
  return reports.find((r) => r.date === date);
}

export function saveReport(report: DailyReport): void {
  const reports = getReports();
  const index = reports.findIndex((r) => r.date === report.date);
  if (index !== -1) {
    reports[index] = report;
  } else {
    reports.push(report);
  }
  saveReports(reports);
}

// Stats
export function getDashboardStats(): DashboardStats {
  const tasks = getTasks();
  const today = new Date().toISOString().split('T')[0];
  
  const completedToday = tasks.filter(
    (t) => t.status === 'done' && t.completedAt?.startsWith(today)
  ).length;
  
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const overdue = tasks.filter(
    (t) => t.dueDate && t.dueDate < today && t.status !== 'done'
  ).length;
  
  const totalCompleted = tasks.filter((t) => t.status === 'done').length;
  const completionRate = tasks.length > 0 
    ? Math.round((totalCompleted / tasks.length) * 100) 
    : 0;
  
  return {
    totalTasks: tasks.length,
    completedToday,
    inProgress,
    overdue,
    completionRate,
  };
}

// Mock external data (for future API integration)
export function getMockExternalData() {
  return {
    unreadEmails: Math.floor(Math.random() * 20),
    githubNotifications: Math.floor(Math.random() * 10),
    calendarEvents: Math.floor(Math.random() * 5),
  };
}

// Generate today's report
export function generateTodayReport(): DailyReport {
  const tasks = getTasks();
  const today = new Date().toISOString().split('T')[0];
  
  return {
    date: today,
    completedTasks: tasks.filter(
      (t) => t.status === 'done' && t.completedAt?.startsWith(today)
    ),
    inProgressTasks: tasks.filter((t) => t.status === 'in-progress'),
    tomorrowPlans: [],
    notes: '',
    externalData: getMockExternalData(),
  };
}
