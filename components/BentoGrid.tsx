'use client';

import { motion } from 'framer-motion';
import { Flame, Play, FileText, Video, ExternalLink, MoreHorizontal } from 'lucide-react';
import CourseCard from '@/components/CourseCard';
import { Course } from '@/types/database';
interface BentoGridProps {
  courses: Course[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
} as const;

const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 25 }
  }
} as const;

const tileHover = { scale: 1.02, y: -2 };
const tileHoverTransition = { type: 'spring', stiffness: 300, damping: 20 } as const;

export default function BentoGrid({ courses }: BentoGridProps) {
  const activityBlocks = Array.from({ length: 75 });

  return (
    <motion.main 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      <motion.section
        variants={tileVariants}
        whileHover={tileHover}
        transition={tileHoverTransition}
        className="group col-span-1 md:col-span-2 rounded-3xl border border-white/5 bg-gradient-to-b from-neutral-900/50 to-neutral-950 p-8 relative overflow-hidden flex flex-col justify-between min-h-[320px]"
      >
        <div className="absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-3xl blur-md -z-10" />
        <div className="absolute right-10 bottom-10 h-40 w-40 rounded-full border border-white/5 flex items-center justify-center pointer-events-none">
          <div className="h-28 w-28 rounded-full border border-dashed border-white/10" />
        </div>

        <div>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Welcome back, <span className="text-indigo-400">Alex</span>
          </h1>
          <p className="mt-3 text-sm text-neutral-400 max-w-md leading-relaxed">
            Your cognitive performance is up 12% today. You have 3 modules pending for the React Mastery certification.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div className="flex gap-8">
            <div>
              <span className="block text-4xl font-bold tracking-tight">12</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Day Streak</span>
            </div>
            <div className="border-l border-white/15 h-10 self-center" />
            <div>
              <span className="block text-4xl font-bold tracking-tight">4.8</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Skill Index</span>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-600 transition-colors">
            <Play className="h-4 w-4 fill-current" />
            <span>Continue Session</span>
          </button>
        </div>
      </motion.section>

      <motion.section
        variants={tileVariants}
        whileHover={tileHover}
        transition={tileHoverTransition}
        className="group col-span-1 rounded-3xl border border-white/5 bg-neutral-900/20 p-6 backdrop-blur-xl flex flex-col justify-between min-h-[320px] relative overflow-hidden"
      >
        <div className="absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-3xl blur-md -z-10" />
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-neutral-200">
              <Flame className="h-4 w-4 text-purple-400" />
              <span>Activity</span>
            </div>
            <span className="text-[11px] text-neutral-500">Last 30 Days</span>
          </div>

          <div className="grid grid-cols-15 gap-1.5 p-2 bg-neutral-950/40 border border-white/5 rounded-2xl">
            {activityBlocks.map((_, index) => (
              <div 
                key={index} 
                className={`aspect-square w-full rounded-[3px] transition-colors ${
                  index % 7 === 0 ? 'bg-indigo-400/80' : 
                  index % 11 === 0 ? 'bg-purple-500/50' : 
                  index % 5 === 0 ? 'bg-neutral-700' : 'bg-neutral-900'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3 mt-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-neutral-400">Weekly Target</span>
              <span className="text-neutral-300 font-medium">85%</span>
            </div>
            <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-neutral-400">Memory Retention</span>
              <span className="text-neutral-300 font-medium">92%</span>
            </div>
            <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
              <div className="h-full w-[92%] bg-pink-500" />
            </div>
          </div>
        </div>
      </motion.section>

      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}

      <motion.section
        variants={tileVariants}
        whileHover={tileHover}
        transition={tileHoverTransition}
        className="group col-span-1 rounded-3xl border border-white/5 bg-neutral-900/20 p-6 backdrop-blur-xl min-h-[220px] relative overflow-hidden"
      >
        <div className="absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-3xl blur-md -z-10" />
        <div className="flex items-center gap-2 text-sm font-semibold text-neutral-200 mb-4">
          <span className="text-indigo-400 font-mono text-xs">&lt;/&gt;</span>
          <span>Quick Assets</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-neutral-900/40 border border-white/5 p-3 hover:bg-neutral-900/80 transition-colors group cursor-pointer">
            <div className="flex items-center gap-3">
              <FileText className="h-4 w-4 text-neutral-400" />
              <span className="text-xs text-neutral-300">React Architecture PDF</span>
            </div>
            <ExternalLink className="h-3 w-3 text-neutral-500 group-hover:text-white transition-colors" />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-neutral-900/40 border border-white/5 p-3 hover:bg-neutral-900/80 transition-colors group cursor-pointer">
            <div className="flex items-center gap-3">
              <Video className="h-4 w-4 text-neutral-400" />
              <span className="text-xs text-neutral-300">Motion Design Keynotes</span>
            </div>
            <ExternalLink className="h-3 w-3 text-neutral-500 group-hover:text-white transition-colors" />
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={tileVariants}
        whileHover={tileHover}
        transition={tileHoverTransition}
        className="group col-span-1 rounded-3xl border border-white/5 bg-neutral-900/20 p-6 backdrop-blur-xl flex flex-col justify-between min-h-[220px] relative overflow-hidden"
      >
        <div className="absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-3xl blur-md -z-10" />
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-neutral-200">Daily Investment</span>
          <MoreHorizontal className="h-4 w-4 text-neutral-500" />
        </div>
        <div className="flex items-end justify-between h-32 pt-2 px-1">
          {[
            { day: 'Mon', val: 'h-[40%]' },
            { day: 'Tue', val: 'h-[65%]' },
            { day: 'Wed', val: 'h-[50%]' },
            { day: 'Thu', val: 'h-[75%]' },
            { day: 'Fri', val: 'h-[60%]' },
            { day: 'Sat', val: 'h-[85%]' },
            { day: 'Sun', val: 'h-[100%] bg-purple-400/90' },
          ].map((bar, i) => (
            <div key={i} className="flex flex-col items-center gap-1 flex-1 group">
              <div className="w-full max-w-[12px] bg-indigo-500/10 rounded-t h-20 relative flex items-end">
                <div className={`w-full rounded-t bg-indigo-400/40 group-hover:bg-indigo-400 transition-all duration-300 ${bar.val}`} />
              </div>
              <span className="text-[9px] text-neutral-500 font-medium uppercase">{bar.day}</span>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.main>
  );
}