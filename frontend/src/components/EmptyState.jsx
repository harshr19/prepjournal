import React from 'react';
import { Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyState = ({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description = 'Once you add data, it will show up here.',
  actionLabel,
  actionTo,
}) => (
  <div className="card flex flex-col items-center justify-center text-center py-16 px-6">
    <div className="w-12 h-12 rounded-full bg-surface-secondary flex items-center justify-center text-ink-secondary mb-4">
      <Icon size={22} />
    </div>
    <h3 className="text-base font-medium text-ink mb-1">{title}</h3>
    <p className="text-sm text-ink-secondary max-w-sm mb-5">{description}</p>
    {actionLabel && actionTo && (
      <Link to={actionTo} className="btn-primary">
        {actionLabel}
      </Link>
    )}
  </div>
);

export default EmptyState;
