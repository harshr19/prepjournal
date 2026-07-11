import React from 'react';
import { Trash2 } from 'lucide-react';
import Input from './Input';
import TextArea from './TextArea';
import Select from './Select';
import { DIFFICULTIES } from '../utils/constants';

const QuestionEditor = ({ question, onChange, onRemove }) => {
  const update = (field, value) => onChange({ ...question, [field]: value });

  return (
    <div className="border border-border rounded-lg p-4 bg-surface-secondary space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-ink-secondary uppercase tracking-wide">Question</span>
        <button
          type="button"
          onClick={onRemove}
          className="text-ink-secondary hover:text-red-600 transition-colors duration-150"
          aria-label="Remove question"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <TextArea
        placeholder="What was asked?"
        value={question.question || ''}
        onChange={(e) => update('question', e.target.value)}
        rows={2}
      />

      <TextArea
        placeholder="Your answer"
        value={question.myAnswer || ''}
        onChange={(e) => update('myAnswer', e.target.value)}
        rows={2}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          placeholder="Topic (e.g. Arrays)"
          value={question.topic || ''}
          onChange={(e) => update('topic', e.target.value)}
        />
        <Select
          options={DIFFICULTIES}
          value={question.difficulty || 'Medium'}
          onChange={(e) => update('difficulty', e.target.value)}
        />
      </div>

      <TextArea
        placeholder="Notes (optional)"
        value={question.notes || ''}
        onChange={(e) => update('notes', e.target.value)}
        rows={2}
      />
    </div>
  );
};

export default QuestionEditor;
