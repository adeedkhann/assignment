import { supabase } from '@/lib/supabase';
import { Course } from '@/types/database';
import BentoGrid from '@/components/BentoGrid';
import { Search, Bell } from 'lucide-react';

export const revalidate = 0;

async function getCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching dashboard database rows:', error.message);
    throw new Error('Failed to synchronize network telemetry.');
  }

  return data || [];
}

export default async function DashboardPage() {
  const courses = await getCourses();

  return (
    <div className="min-h-screen w-full bg-neutral-950 p-4 pb-24 text-white md:p-8 md:pb-8">
 
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input 
            type="text" 
            placeholder="Search modules, files, classmates..." 
            className="w-full rounded-xl bg-neutral-900/60 border border-white/5 py-2.5 pl-11 pr-4 text-sm text-neutral-300 placeholder-neutral-500 outline-none focus:border-indigo-500/30 transition-colors"
          />
        </div>
        
        <div className="flex items-center gap-6 self-end sm:self-auto">
          <button className="relative text-neutral-400 hover:text-white transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 h-1.5 w-1.5 rounded-full bg-pink-500" />
          </button>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">Level 24</span>
            <div className="h-2 w-24 rounded-full bg-neutral-800 overflow-hidden">
              <div className="h-full w-[70%] bg-gradient-to-r from-indigo-500 to-purple-500" />
            </div>
          </div>
        </div>
      </header>

      <BentoGrid courses={courses} />
    </div>
  );
}