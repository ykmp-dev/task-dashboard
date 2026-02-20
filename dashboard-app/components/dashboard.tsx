'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Mail, 
  Github, 
  Calendar,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { Task, DashboardStats } from '@/lib/types';
import { getTasks, getDashboardStats, updateTask } from '@/lib/store';
import Link from 'next/link';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

export function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalTasks: 0,
    completedToday: 0,
    inProgress: 0,
    overdue: 0,
    completionRate: 0,
  });
  const [externalData, setExternalData] = useState({
    unreadEmails: 5,
    githubNotifications: 2,
    calendarEvents: 3,
  });

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  function loadData() {
    const taskData = getTasks();
    setTasks(taskData);
    setStats(getDashboardStats());
    // Mock external data - replace with real API calls
    setExternalData({
      unreadEmails: Math.floor(Math.random() * 15) + 1,
      githubNotifications: Math.floor(Math.random() * 8),
      calendarEvents: Math.floor(Math.random() * 6),
    });
  }

  function toggleTask(task: Task) {
    const newStatus: Task['status'] = task.status === 'done' ? 'todo' : 'done';
    const updated: Task = {
      ...task,
      status: newStatus,
      completedAt: newStatus === 'done' ? new Date().toISOString() : undefined,
    };
    updateTask(updated);
    loadData();
  }

  const todayTasks = tasks.filter(
    (t) =>
      t.dueDate === new Date().toISOString().split('T')[0] ||
      t.status === 'in-progress'
  ).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">
            こんにちは 👋
          </h1>
          <p className="text-slate-400 mt-1">
            {format(new Date(), 'yyyy年M月d日 EEEE', { locale: ja })}
          </p>
        </div>
        <Link href="/tasks">
          <Button className="bg-blue-600 hover:bg-blue-700">
            タスクを追加
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              本日完了
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-2xl font-bold text-slate-100">
                {stats.completedToday}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              進行中
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              <span className="text-2xl font-bold text-slate-100">
                {stats.inProgress}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              期限超過
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <span className="text-2xl font-bold text-slate-100">
                {stats.overdue}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-400">
              完了率
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              <span className="text-2xl font-bold text-slate-100">
                {stats.completionRate}%
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Tasks */}
        <Card className="lg:col-span-2 bg-slate-800 border-slate-700">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-slate-100">本日のタスク</CardTitle>
            <Link href="/tasks">
              <Button variant="ghost" size="sm" className="text-slate-400">
                すべて見る <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {todayTasks.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                本日のタスクはありません
              </div>
            ) : (
              <div className="space-y-2">
                {todayTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors"
                  >
                    <button
                      onClick={() => toggleTask(task)}
                      className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        task.status === 'done'
                          ? 'bg-green-500 border-green-500'
                          : 'border-slate-500 hover:border-blue-500'
                      }`}
                    >
                      {task.status === 'done' && (
                        <CheckCircle2 className="h-3 w-3 text-white" />
                      )}
                    </button>
                    <span
                      className={`flex-1 ${
                        task.status === 'done'
                          ? 'line-through text-slate-500'
                          : 'text-slate-200'
                      }`}
                    >
                      {task.title}
                    </span>
                    <Badge
                      variant={
                        task.priority === 'high'
                          ? 'destructive'
                          : task.priority === 'medium'
                          ? 'default'
                          : 'secondary'
                      }
                      className="text-xs"
                    >
                      {task.priority === 'high'
                        ? '高'
                        : task.priority === 'medium'
                        ? '中'
                        : '低'}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* External Data */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-slate-100">外部連携</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <Mail className="h-5 w-5 text-red-500" />
                </div>
                <span className="text-slate-200">未読メール</span>
              </div>
              <Badge variant="secondary" className="bg-red-500/20 text-red-400">
                {externalData.unreadEmails}
              </Badge>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gray-500/20">
                  <Github className="h-5 w-5 text-gray-400" />
                </div>
                <span className="text-slate-200">GitHub通知</span>
              </div>
              <Badge variant="secondary" className="bg-gray-500/20 text-gray-400">
                {externalData.githubNotifications}
              </Badge>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/20">
                  <Calendar className="h-5 w-5 text-blue-500" />
                </div>
                <span className="text-slate-200">今日の予定</span>
              </div>
              <Badge variant="secondary" className="bg-blue-500/20 text-blue-400">
                {externalData.calendarEvents}
              </Badge>
            </div>

            <div className="pt-4 border-t border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">全体の進捗</span>
                <span className="text-sm font-medium text-slate-200">
                  {stats.completionRate}%
                </span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
