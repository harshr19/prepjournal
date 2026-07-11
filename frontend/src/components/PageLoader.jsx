import React from 'react';
import { BookOpen } from 'lucide-react';

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-3 text-ink-secondary">
      <BookOpen size={28} className="text-accent animate-pulse" />
      <p className="text-sm">Loading PrepJournal...</p>
    </div>
  </div>
);

export default PageLoader;
