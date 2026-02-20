'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  CheckSquare,
  FileText,
} from 'lucide-react';

const navigation = [
  { name: 'ホーム', href: '/', icon: LayoutDashboard },
  { name: 'タスク', href: '/tasks', icon: CheckSquare },
  { name: 'レポート', href: '/reports', icon: FileText },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50">
      <div className="flex items-center justify-around px-4 py-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 py-2 px-4 rounded-lg text-xs font-medium transition-colors',
                isActive
                  ? 'text-blue-400'
                  : 'text-slate-400'
              )}
            >
              <Icon className={cn('h-5 w-5', isActive && 'text-blue-400')} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
