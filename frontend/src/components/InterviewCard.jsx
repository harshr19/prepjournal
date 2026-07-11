import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Calendar } from 'lucide-react';
import Badge from './Badge';
import { formatDate } from '../utils/formatDate';
import { RESULT_STYLES, DIFFICULTY_STYLES } from '../utils/constants';

const InterviewCard = ({ interview }) => (
  <Link
    to={`/interviews/${interview._id}`}
    className="card p-5 block hover:shadow-card transition-shadow duration-150"
  >
    <div className="flex items-start justify-between gap-3 mb-3">
      <div>
        <h3 className="text-base font-semibold text-ink flex items-center gap-2">
          <Building2 size={16} className="text-ink-secondary" />
          {interview.company}
        </h3>
        <p className="text-sm text-ink-secondary mt-0.5">{interview.role}</p>
      </div>
      <Badge className={RESULT_STYLES[interview.result]}>{interview.result}</Badge>
    </div>

    <div className="flex items-center gap-4 text-sm text-ink-secondary">
      <span className="flex items-center gap-1.5">
        <Calendar size={14} />
        {formatDate(interview.interviewDate)}
      </span>
      <Badge className={DIFFICULTY_STYLES[interview.difficulty]}>{interview.difficulty}</Badge>
      {interview.rounds?.length > 0 && (
        <span>{interview.rounds.length} round{interview.rounds.length > 1 ? 's' : ''}</span>
      )}
    </div>
  </Link>
);

export default InterviewCard;
