import React, { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../layouts/DashboardLayout';
import SearchAndFilterBar from '../components/SearchAndFilterBar';
import InterviewCard from '../components/InterviewCard';
import EmptyState from '../components/EmptyState';
import { InterviewCardSkeleton } from '../components/Skeleton';
import { getInterviews, searchInterviews } from '../services/interviewService';

const Interviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [result, setResult] = useState('');

  const loadInterviews = useCallback(async () => {
    setLoading(true);
    try {
      if (query.trim()) {
        const data = await searchInterviews(query.trim());
        setInterviews(data);
      } else {
        const data = await getInterviews({ difficulty, result });
        setInterviews(data.interviews);
      }
    } catch (error) {
      toast.error('Unable to load interviews');
    } finally {
      setLoading(false);
    }
  }, [query, difficulty, result]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadInterviews();
    }, 250);
    return () => clearTimeout(timeout);
  }, [loadInterviews]);

  const filteredWhileSearching = query.trim()
    ? interviews.filter(
        (i) => (!difficulty || i.difficulty === difficulty) && (!result || i.result === result)
      )
    : interviews;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Interview Experiences</h1>
          <p className="text-sm text-ink-secondary mt-1">Every interview you have logged, in one place.</p>
        </div>
      </div>

      <SearchAndFilterBar
        query={query}
        onQueryChange={setQuery}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        result={result}
        onResultChange={setResult}
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <InterviewCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredWhileSearching.length === 0 ? (
        <EmptyState
          title="No matching interviews"
          description="Try adjusting your search or filters, or add a new interview experience."
          actionLabel="Add Interview"
          actionTo="/interviews/new"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredWhileSearching.map((interview) => (
            <InterviewCard key={interview._id} interview={interview} />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default Interviews;
