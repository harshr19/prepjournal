import React from 'react';
import { Trash2, Plus } from 'lucide-react';
import Select from './Select';
import TextArea from './TextArea';
import QuestionEditor from './QuestionEditor';
import { ROUND_TYPES, DIFFICULTIES } from '../utils/constants';

const emptyQuestion = () => ({
  question: '',
  myAnswer: '',
  topic: '',
  difficulty: 'Medium',
  notes: '',
});

const RoundEditor = ({ round, index, onChange, onRemove }) => {
  const update = (field, value) => onChange({ ...round, [field]: value });

  const addQuestion = () => {
    update('questions', [...(round.questions || []), emptyQuestion()]);
  };

  const updateQuestion = (qIndex, updatedQuestion) => {
    const questions = [...round.questions];
    questions[qIndex] = updatedQuestion;
    update('questions', questions);
  };

  const removeQuestion = (qIndex) => {
    update(
      'questions',
      round.questions.filter((_, i) => i !== qIndex)
    );
  };

  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-ink">Round {index + 1}</h4>
        <button
          type="button"
          onClick={onRemove}
          className="text-ink-secondary hover:text-red-600 transition-colors duration-150 flex items-center gap-1 text-sm"
        >
          <Trash2 size={16} />
          Remove round
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Round Type"
          options={ROUND_TYPES}
          value={round.roundType || ROUND_TYPES[0]}
          onChange={(e) => update('roundType', e.target.value)}
        />
        <Select
          label="Difficulty"
          options={DIFFICULTIES}
          value={round.difficulty || 'Medium'}
          onChange={(e) => update('difficulty', e.target.value)}
        />
      </div>

      <TextArea
        label="Round Notes"
        placeholder="Optional notes about this round"
        value={round.notes || ''}
        onChange={(e) => update('notes', e.target.value)}
        rows={2}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-ink">Questions</span>
          <button type="button" onClick={addQuestion} className="btn-secondary text-xs px-3 py-1.5">
            <Plus size={14} />
            Add Question
          </button>
        </div>

        {(!round.questions || round.questions.length === 0) && (
          <p className="text-sm text-ink-secondary">No questions added for this round yet.</p>
        )}

        {round.questions?.map((question, qIndex) => (
          <QuestionEditor
            key={qIndex}
            question={question}
            onChange={(updated) => updateQuestion(qIndex, updated)}
            onRemove={() => removeQuestion(qIndex)}
          />
        ))}
      </div>
    </div>
  );
};

export default RoundEditor;
