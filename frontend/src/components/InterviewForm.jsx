import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus } from 'lucide-react';
import Input from './Input';
import TextArea from './TextArea';
import Select from './Select';
import RoundEditor from './RoundEditor';
import { DIFFICULTIES, RESULTS, ROUND_TYPES } from '../utils/constants';
import { toInputDate } from '../utils/formatDate';

const emptyRound = () => ({
  roundType: ROUND_TYPES[0],
  difficulty: 'Medium',
  notes: '',
  questions: [],
});

const InterviewForm = ({ defaultValues, onSubmit, submitLabel = 'Save Interview', submitting }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      company: defaultValues?.company || '',
      role: defaultValues?.role || '',
      interviewDate: toInputDate(defaultValues?.interviewDate) || '',
      difficulty: defaultValues?.difficulty || 'Medium',
      result: defaultValues?.result || 'In Progress',
      notes: defaultValues?.notes || '',
    },
  });

  const [rounds, setRounds] = useState(defaultValues?.rounds || []);

  const addRound = () => setRounds((prev) => [...prev, emptyRound()]);
  const updateRound = (index, updatedRound) =>
    setRounds((prev) => prev.map((r, i) => (i === index ? updatedRound : r)));
  const removeRound = (index) => setRounds((prev) => prev.filter((_, i) => i !== index));

  const submitHandler = (values) => {
    onSubmit({ ...values, rounds });
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-8" noValidate>
      <div className="card p-6 space-y-4">
        <h2 className="text-base font-semibold text-ink">Interview Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Company Name"
            placeholder="e.g. Google"
            error={errors.company?.message}
            {...register('company', { required: 'Company name is required' })}
          />
          <Input
            label="Role"
            placeholder="e.g. Software Engineer"
            error={errors.role?.message}
            {...register('role', { required: 'Role is required' })}
          />
          <Input
            label="Interview Date"
            type="date"
            error={errors.interviewDate?.message}
            {...register('interviewDate', { required: 'Interview date is required' })}
          />
          <Select label="Overall Difficulty" options={DIFFICULTIES} {...register('difficulty')} />
          <Select label="Result" options={RESULTS} {...register('result')} />
        </div>
        <TextArea label="Personal Notes" placeholder="Overall thoughts about this interview" {...register('notes')} rows={3} />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-ink">Interview Rounds</h2>
          <button type="button" onClick={addRound} className="btn-secondary">
            <Plus size={16} />
            Add Round
          </button>
        </div>

        {rounds.length === 0 && (
          <div className="card p-6 text-center text-sm text-ink-secondary">
            No rounds added yet. Add a round to log questions and notes.
          </div>
        )}

        {rounds.map((round, index) => (
          <RoundEditor
            key={index}
            round={round}
            index={index}
            onChange={(updated) => updateRound(index, updated)}
            onRemove={() => removeRound(index)}
          />
        ))}
      </div>

      <div className="flex justify-end">
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default InterviewForm;
