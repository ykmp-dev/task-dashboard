'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Mail,
  Github,
  Calendar,
  Save,
  Plus,
  X,
} from 'lucide-react';
import { Task, DailyReport } from '@/lib/types';
import {
  getTasks,
  getReportByDate,
  saveReport,
  getMockExternalData,
} from '@/lib/store';
import { format, addDays, subDays } from 'date-fns';
import { ja } from 'date-fns/locale';

export function DailyReportView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [report, setReport] = useState<DailyReport | null>(null);
  const [notes, setNotes] = useState('');
  const [tomorrowPlans, setTomorrowPlans] = useState<string[]>([]);
  const [newPlan, setNewPlan] = useState('');
  const [externalData, setExternalData] = useState({
    unreadEmails: 0,
    githubNotifications: 0,
    calendarEvents: 0,
  });

  const dateStr = format(currentDate, 'yyyy-MM-dd');
  const displayDate = format(currentDate, 'yyyy年M月d日 EEEE', { locale: ja });

  useEffect(() => {
    loadData();
  }, [currentDate]);

  function loadData() {
    const taskData = getTasks();
    setTasks(taskData);

    const savedReport = getReportByDate(dateStr);
    if (savedReport) {
      setReport(savedReport);
      setNotes(savedReport.notes);
      setTomorrowPlans(savedReport.tomorrowPlans);
      setExternalData(savedReport.externalData);
    } else {
      // Generate new report
      const completedTasks = taskData.filter(
        (t) => t.status === 'done' && t.completedAt?.startsWith(dateStr)
      );
      const inProgressTasks = taskData.filter(
        (t) =>
          t.status === 'in-progress' &&
          (t.createdAt.startsWith(dateStr) ||
            (t.dueDate && t.dueDate >= dateStr))
      );

      const newReport: DailyReport = {
        date: dateStr,
        completedTasks,
        inProgressTasks,
        tomorrowPlans: [],
        notes: '',
        externalData: getMockExternalData(),
      };
      setReport(newReport);
      setNotes('');
      setTomorrowPlans([]);
      setExternalData(newReport.externalData);
    }
  }

  function handleSave() {
    if (report) {
      saveReport({
        ...report,
        notes,
        tomorrowPlans,
      });
      alert('レポートを保存しました');
    }
  }

  function addTomorrowPlan() {
    if (newPlan.trim()) {
      setTomorrowPlans([...tomorrowPlans, newPlan.trim()]);
      setNewPlan('');
    }
  }

  function removeTomorrowPlan(index: number) {
    setTomorrowPlans(tomorrowPlans.filter((_, i) => i !== index));
  }

  const isToday = dateStr === format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">デイリーレポート</h1>
          <p className="text-slate-400 mt-1">日々の活動を記録・振り返る</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(subDays(currentDate, 1))}
            className="border-slate-600"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg border border-slate-700">
            <CalendarIcon className="h-4 w-4 text-slate-400" />
            <span className="text-slate-200 font-medium">
              {displayDate}
              {isToday && (
                <Badge className="ml-2 bg-blue-500/20 text-blue-400">今日</Badge>
              )}
            </span>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(addDays(currentDate, 1))}
            className="border-slate-600"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* External Data Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500/20">
                <Mail className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-slate-400">未読メール</p>
                <p className="text-2xl font-bold text-slate-100">
                  {externalData.unreadEmails}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gray-500/20">
                <Github className="h-5 w-5 text-gray-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">GitHub通知</p>
                <p className="text-2xl font-bold text-slate-100">
                  {externalData.githubNotifications}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/20">
                <Calendar className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-slate-400">予定</p>
                <p className="text-2xl font-bold text-slate-100">
                  {externalData.calendarEvents}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completed Tasks */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-slate-100 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              完了タスク ({report?.completedTasks.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {report?.completedTasks.length === 0 ? (
              <p className="text-slate-500 text-center py-4">完了したタスクはありません</p>
            ) : (
              <div className="space-y-2">
                {report?.completedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-2 p-2 rounded bg-slate-700/50"
                  >
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-slate-300">{task.title}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* In Progress Tasks */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-slate-100 flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-500" />
              進行中タスク ({report?.inProgressTasks.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {report?.inProgressTasks.length === 0 ? (
              <p className="text-slate-500 text-center py-4">進行中のタスクはありません</p>
            ) : (
              <div className="space-y-2">
                {report?.inProgressTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-2 p-2 rounded bg-slate-700/50"
                  >
                    <Clock className="h-4 w-4 text-blue-500" />
                    <span className="text-slate-300">{task.title}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tomorrow's Plans */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-100">明日の予定</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newPlan}
              onChange={(e) => setNewPlan(e.target.value)}
              placeholder="明日やることを追加..."
              className="flex-1 bg-slate-700 border-slate-600 text-slate-100"
              onKeyDown={(e) => e.key === 'Enter' && addTomorrowPlan()}
            />
            <Button onClick={addTomorrowPlan} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            {tomorrowPlans.length === 0 ? (
              <p className="text-slate-500 text-center py-4">明日の予定はまだありません</p>
            ) : (
              tomorrowPlans.map((plan, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50"
                >
                  <span className="text-slate-200">{plan}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeTomorrowPlan(index)}
                    className="h-8 w-8 text-slate-400 hover:text-red-400"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-100">メモ・振り返り</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="今日の振り返り、気づき、明日へのメモなど..."
            className="min-h-[150px] bg-slate-700 border-slate-600 text-slate-100 resize-none"
          />
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          className="bg-green-600 hover:bg-green-700"
          size="lg"
        >
          <Save className="h-4 w-4 mr-2" />
          レポートを保存
        </Button>
      </div>
    </div>
  );
}

// Simple Input component for this file
function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
