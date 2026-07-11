import React from 'react';
import { BookOpen } from 'lucide-react';

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-screen bg-surface-secondary flex items-center justify-center px-4">
    <div className="w-full max-w-sm">
      <div className="flex flex-col items-center mb-8">
        <div className="w-11 h-11 rounded-xl bg-accent text-white flex items-center justify-center mb-4">
          <BookOpen size={22} />
        </div>
        <h1 className="text-xl font-semibold text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-ink-secondary mt-1 text-center">{subtitle}</p>}
      </div>
      <div className="card p-6">{children}</div>
    </div>
  </div>
);

export default AuthLayout;
