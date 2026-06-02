'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Course } from '@/types/database';

const DynamicIcon = ({ name }: { name: string }) => {
  const normalizedName = name.charAt(0).toUpperCase() + name.slice(1);
  const IconComponent = (Icons as any)[normalizedName] || Icons.BookOpen;
  
  return <IconComponent className="h-5 w-5 text-indigo-400" />;
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 25 }
  }
} as const;

export default function CourseCard({ course }: { course: Course }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative group overflow-hidden rounded-3xl border border-white/5 bg-neutral-900/20 p-6 backdrop-blur-xl flex flex-col justify-between min-h-[220px]"
    >
      <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-3xl blur-md -z-10" />

      <div>
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 border border-white/5">
          <DynamicIcon name={course.icon_name} />
        </div>
        
        <h3 className="text-lg font-bold text-neutral-200 group-hover:text-white transition-colors duration-300">
          {course.title}
        </h3>
        
        <p className="mt-1.5 text-xs text-neutral-500 font-mono leading-relaxed">
          Optimizing spatial systems architecture benchmarks.
        </p>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-[11px] text-neutral-500 mb-1.5 font-bold uppercase tracking-wider">
          <span>Progress</span>
          <span className="text-neutral-300 font-mono">{course.progress}%</span>
        </div>
        
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-950 border border-white/5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
          />
        </div>
      </div>
    </motion.article>
  );
}