'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, BarChart3, Settings, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <nav 
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 flex h-16 border-t border-white/5 bg-neutral-950/80 backdrop-blur-md transition-all duration-300 md:sticky md:top-0 md:h-screen md:border-r md:border-t-0",
        isCollapsed ? "md:w-20" : "md:w-64"
      )}
    >
      <div className="flex w-full flex-row items-center justify-around px-4 md:flex-col md:items-stretch md:justify-start md:gap-2 md:py-6">
        {/* Toggle Button Hidden on Mobile */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden items-center justify-center rounded-lg p-2 text-neutral-400 hover:bg-white/5 hover:text-white md:flex mb-6 self-end"
        >
          <Menu className="h-5 w-5" />
        </button>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex items-center justify-center rounded-xl p-3 text-sm font-medium text-neutral-400 transition-colors hover:text-white md:justify-start md:gap-4 md:px-4"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-highlight"
                  className="absolute inset-0 rounded-xl bg-white/5 border border-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 h-5 w-5" />
              <span className={cn(
                "relative z-10 hidden transition-opacity md:block",
                isCollapsed ? "md:hidden" : "md:block"
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}