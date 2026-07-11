import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Calendar, Pencil, Trash2 } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import PageLoader from '../components/PageLoader';
import Badge from '../components/Badge';
import ConfirmDialog from '../components/ConfirmDialog';
import { getInterview, deleteInterview } from '../services/interviewService';
import { formatDate } from '../utils/formatDate';
import { RESULT_STYLES, DIFFICULTY_STYLES } from '../utils/constants';

const InterviewDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getInterview(id);
        setInterview(data);
      } catch (error) {
        toast.error('Unable to load interview');
        navigate('/interviews');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteInterview(id);
      toast.success('Interview deleted');
      navigate('/interviews');
    } catch (error) {
      toast.error('Unable to delete interview');
    } finally {
      setDeleting(false);
      setDialogOpen(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!interview) return null;

  return (
    <DashboardLayout>
      <Link to="/interviews" className="flex items-center gap-1.5 text-sm text-ink-secondary hover:text-ink mb-6 w-fit">
        <ArrowLeft size={16} />
        Back to Interviews
      </Link>

      <div className="card p-6 mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-ink">{interview.company}</h1>
            <p className="text-sm text-ink-secondary mt-1">{interview.role}</p>
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <span className="flex items-center gap-1.5 text-sm text-ink-secondary">
                <Calendar size={14} />
                {formatDate(interview.interviewDate)}
              </span>
              <Badge className={RESULT_STYLES[interview.result]}>{interview.result}</Badge>
              <Badge className={DIFFICULTY_STYLES[interview.difficulty]}>{interview.difficulty}</Badge>
            </div>
          </div>
          <div className="flex gap-3">
            <Link to={`/interviews/${id}/edit`} className="btn-secondary">
              <Pencil size={16} />
              Edit
            </Link>
            <button className="btn-danger" onClick={() => setDialogOpen(true)}>
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>

        {interview.notes && (
          <div className="mt-6 pt-6 border-t border-border">
            <h3 className="text-sm font-medium text-ink mb-2">Personal Notes</h3>
            <p className="text-sm text-ink-secondary whitespace-pre-wrap">{interview.notes}</p>
          </div>
        )}
      </div>

      <h2 className="text-lg font-semibold text-ink mb-4">Interview Rounds</h2>

      {interview.rounds.length === 0 ? (
        <div className="card p-6 text-center text-sm text-ink-secondary">
          No rounds were logged for this interview.
        </div>
      ) : (
        <div className="space-y-4">
          {interview.rounds.map((round, index) => (
            <div key={round._id || index} className="card p-6">
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <h3 className="text-base font-semibold text-ink">
                  Round {index + 1}: {round.roundType}
                </h3>
                <Badge className={DIFFICULTY_STYLES[round.difficulty]}>{round.difficulty}</Badge>
              </div>
              {round.notes && <p className="text-sm text-ink-secondary mb-4">{round.notes}</p>}

              {round.questions?.length > 0 && (
                <div className="space-y-4">
                  {round.questions.map((question, qIndex) => (
                    <div key={question._id || qIndex} className="border-t border-border pt-4">
                      <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
                        <p className="text-sm font-medium text-ink">{question.question}</p>
                        <Badge className={DIFFICULTY_STYLES[question.difficulty]}>{question.difficulty}</Badge>
                      </div>
                      {question.topic && <p className="text-xs text-ink-secondary mb-2">Topic: {question.topic}</p>}
                      {question.myAnswer && (
                        <p className="text-sm text-ink-secondary whitespace-pre-wrap mb-1">{question.myAnswer}</p>
                      )}
                      {question.notes && (
                        <p className="text-xs text-ink-secondary italic whitespace-pre-wrap">{question.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={dialogOpen}
        title="Delete this interview?"
        description="This will permanently remove the interview, its rounds, and all questions."
        onConfirm={handleDelete}
        onCancel={() => setDialogOpen(false)}
        loading={deleting}
      />
    </DashboardLayout>
  );
};

export default InterviewDetail;
