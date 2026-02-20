'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Circle,
  Clock,
  Calendar,
  Search,
  Filter,
} from 'lucide-react';
import { Task } from '@/lib/types';
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from '@/lib/store';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<'all' | 'todo' | 'in-progress' | 'done'>('all');
  const [search, setSearch] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo' as Task['status'],
    priority: 'medium' as Task['priority'],
    dueDate: '',
  });

  useEffect(() => {
    loadTasks();
  }, []);

  function loadTasks() {
    setTasks(getTasks());
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    if (editingTask) {
      updateTask({
        ...editingTask,
        ...formData,
      });
    } else {
      addTask({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
      });
    }
    
    resetForm();
    loadTasks();
    setIsDialogOpen(false);
  }

  function handleEdit(task: Task) {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate || '',
    });
    setIsDialogOpen(true);
  }

  function handleDelete(taskId: string) {
    if (confirm('このタスクを削除しますか？')) {
      deleteTask(taskId);
      loadTasks();
    }
  }

  function handleStatusChange(task: Task, newStatus: Task['status']) {
    updateTask({
      ...task,
      status: newStatus,
      completedAt: newStatus === 'done' ? new Date().toISOString() : undefined,
    });
    loadTasks();
  }

  function resetForm() {
    setFormData({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      dueDate: '',
    });
    setEditingTask(null);
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = filter === 'all' || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
                         task.description?.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <Circle className="h-5 w-5 text-slate-500" />;
    }
  };

  const getStatusText = (status: Task['status']) => {
    switch (status) {
      case 'done':
        return '完了';
      case 'in-progress':
        return '進行中';
      default:
        return '未着手';
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-green-500/20 text-green-400 border-green-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-100">タスク管理</h1>
          <p className="text-slate-400 mt-1">
            全{tasks.length}件のタスク
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => {
                resetForm();
                setIsDialogOpen(true);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              タスクを追加
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 text-slate-100">
            <DialogHeader>
              <DialogTitle>
                {editingTask ? 'タスクを編集' : '新規タスク'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="text-sm text-slate-400">タイトル</label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="タスクのタイトル"
                  className="bg-slate-700 border-slate-600 text-slate-100"
                  required
                />
              </div>

              <div>
                <label className="text-sm text-slate-400">説明（任意）</label>
                <Input
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="タスクの詳細"
                  className="bg-slate-700 border-slate-600 text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-400">ステータス</label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: Task['status']) =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="todo">未着手</SelectItem>
                      <SelectItem value="in-progress">進行中</SelectItem>
                      <SelectItem value="done">完了</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm text-slate-400">優先度</label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value: Task['priority']) =>
                      setFormData({ ...formData, priority: value })
                    }
                  >
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="low">低</SelectItem>
                      <SelectItem value="medium">中</SelectItem>
                      <SelectItem value="high">高</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm text-slate-400">期限（任意）</label>
                <Input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, dueDate: e.target.value })
                  }
                  className="bg-slate-700 border-slate-600 text-slate-100"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 border-slate-600"
                >
                  キャンセル
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  {editingTask ? '更新' : '追加'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <Input
                placeholder="タスクを検索..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-slate-100"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'todo', 'in-progress', 'done'] as const).map((f) => (
                <Button
                  key={f}
                  variant={filter === f ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(f)}
                  className={
                    filter === f
                      ? 'bg-blue-600'
                      : 'border-slate-600 text-slate-400'
                  }
                >
                  {f === 'all' && 'すべて'}
                  {f === 'todo' && '未着手'}
                  {f === 'in-progress' && '進行中'}
                  {f === 'done' && '完了'}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="py-12 text-center text-slate-500">
              {search || filter !== 'all'
                ? '該当するタスクがありません'
                : 'タスクがありません。新規作成してください。'}
            </CardContent>
          </Card>
        ) : (
          filteredTasks.map((task) => (
            <Card
              key={task.id}
              className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors"
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <button
                    onClick={() =>
                      handleStatusChange(
                        task,
                        task.status === 'done' ? 'todo' : 'done'
                      )
                    }
                    className="mt-1"
                  >
                    {getStatusIcon(task.status)}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        className={`font-medium ${
                          task.status === 'done'
                            ? 'line-through text-slate-500'
                            : 'text-slate-200'
                        }`}
                      >
                        {task.title}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(task)}
                          className="h-8 w-8 text-slate-400 hover:text-slate-200"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(task.id)}
                          className="h-8 w-8 text-slate-400 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {task.description && (
                      <p className="text-sm text-slate-400 mt-1">{task.description}</p>
                    )}

                    <div className="flex items-center gap-2 mt-3">
                      <Badge
                        variant="outline"
                        className={`text-xs ${getPriorityColor(task.priority)}`}
                      >
                        {task.priority === 'high'
                          ? '優先度: 高'
                          : task.priority === 'medium'
                          ? '優先度: 中'
                          : '優先度: 低'}
                      </Badge>

                      {task.dueDate && (
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            task.dueDate < new Date().toISOString().split('T')[0] &&
                            task.status !== 'done'
                              ? 'bg-red-500/20 text-red-400 border-red-500/30'
                              : 'bg-slate-700 text-slate-400 border-slate-600'
                          }`}
                        >
                          <Calendar className="h-3 w-3 mr-1 inline" />
                          {format(new Date(task.dueDate), 'M/d', { locale: ja })}
                        </Badge>
                      )}

                      <Badge
                        variant="outline"
                        className="text-xs bg-slate-700 text-slate-400 border-slate-600"
                      >
                        {getStatusText(task.status)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
