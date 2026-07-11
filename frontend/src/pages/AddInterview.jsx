import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../layouts/DashboardLayout';
import InterviewForm from '../components/InterviewForm';
import { createInterview } from '../services/interviewService';

const AddInterview = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      const interview = await createInterview(values);
      toast.success('Interview added successfully');
      navigate(`/interviews/${interview._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create interview');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-ink">Add Interview Experience</h1>
        <p className="text-sm text-ink-secondary mt-1">Document a new interview while it is fresh in your mind.</p>
      </div>
      <InterviewForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Save Interview" />
    </DashboardLayout>
  );
};

export default AddInterview;
