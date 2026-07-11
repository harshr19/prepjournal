import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-white px-4">
    <div className="text-center">
      <div className="w-14 h-14 rounded-full bg-surface-secondary flex items-center justify-center text-ink-secondary mx-auto mb-5">
        <FileQuestion size={26} />
      </div>
      <h1 className="text-xl font-semibold text-ink mb-2">Page not found</h1>
      <p className="text-sm text-ink-secondary mb-6">The page you are looking for does not exist.</p>
      <Link to="/dashboard" className="btn-primary">
        Back to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFound;
