import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../layouts/DashboardLayout';
import InterviewForm from '../components/InterviewForm';
import PageLoader from '../components/PageLoader';
import { getInterview, updateInterview } from '../services/interviewService';

const EditInterview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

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

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await updateInterview(id, values);
      toast.success('Interview updated successfully');
      navigate(`/interviews/${id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update interview');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-ink">Edit Interview Experience</h1>
        <p className="text-sm text-ink-secondary mt-1">Update the details of this interview.</p>
      </div>
      <InterviewForm
        defaultValues={interview}
        onSubmit={handleSubmit}
        submitting={submitting}
        submitLabel="Update Interview"
      />
    </DashboardLayout>
  );
};

export default EditInterview;
