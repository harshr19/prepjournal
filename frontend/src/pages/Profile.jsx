import React from 'react';
import { User, Mail, Calendar } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../hooks/useAuth';
import { formatDate } from '../utils/formatDate';

const Profile = () => {
  const { user } = useAuth();

  const items = [
    { label: 'Name', value: user?.name, icon: User },
    { label: 'Email', value: user?.email, icon: Mail },
    { label: 'Joined', value: formatDate(user?.createdAt), icon: Calendar },
  ];

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-ink">Profile</h1>
        <p className="text-sm text-ink-secondary mt-1">Your account information.</p>
      </div>

      <div className="card p-6 max-w-md">
        <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center text-xl font-semibold mb-6">
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>

        <div className="space-y-5">
          {items.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-surface-secondary flex items-center justify-center text-ink-secondary">
                <Icon size={16} />
              </div>
              <div>
                <p className="text-xs text-ink-secondary">{label}</p>
                <p className="text-sm font-medium text-ink">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
