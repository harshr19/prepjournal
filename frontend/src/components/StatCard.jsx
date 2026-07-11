import React from 'react';

const StatCard = ({ label, value, icon: Icon, accentClass = 'text-accent' }) => (
  <div className="card p-5 flex items-center justify-between">
    <div>
      <p className="text-sm text-ink-secondary mb-1">{label}</p>
      <p className="text-2xl font-semibold text-ink">{value}</p>
    </div>
    <div className={`w-10 h-10 rounded-lg bg-surface-secondary flex items-center justify-center ${accentClass}`}>
      <Icon size={20} />
    </div>
  </div>
);

export default StatCard;
