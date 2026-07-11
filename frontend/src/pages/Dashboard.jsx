import React, { useEffect, useState } from 'react';
import { Briefcase, Building2, Trophy, XCircle } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import { StatCardSkeleton, InterviewCardSkeleton } from '../components/Skeleton';
import InterviewCard from '../components/InterviewCard';
import EmptyState from '../components/EmptyState';
import { getInterviews } from '../services/interviewService';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getInterviews();
        setInterviews(data.interviews);
        setStats(data.stats);
      } catch (error) {
        toast.error('Unable to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const recentInterviews = interviews.slice(0, 4);

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-ink">Welcome back, {user?.name}</h1>
        <p className="text-sm text-ink-secondary mt-1">Here is a snapshot of your interview preparation.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {loading || !stats ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Total Interviews" value={stats.totalInterviews} icon={Briefcase} />
            <StatCard label="Companies Interviewed" value={stats.companiesInterviewed} icon={Building2} />
            <StatCard label="Offers" value={stats.offers} icon={Trophy} accentClass="text-green-600" />
            <StatCard label="Rejections" value={stats.rejections} icon={XCircle} accentClass="text-red-600" />
          </>
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-ink mb-4">Recent Interview Experiences</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <InterviewCardSkeleton key={i} />
            ))}
          </div>
        ) : recentInterviews.length === 0 ? (
          <EmptyState
            title="No interviews logged yet"
            description="Start documenting your interview experiences to see them here."
            actionLabel="Add Your First Interview"
            actionTo="/interviews/new"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentInterviews.map((interview) => (
              <InterviewCard key={interview._id} interview={interview} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
