import React from 'react';
import { Search } from 'lucide-react';
import { DIFFICULTIES, RESULTS } from '../utils/constants';

const SearchAndFilterBar = ({ query, onQueryChange, difficulty, onDifficultyChange, result, onResultChange }) => (
  <div className="flex flex-col sm:flex-row gap-3 mb-6">
    <div className="relative flex-1">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-secondary" />
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search by company, role, or topic"
        className="input-field pl-9"
      />
    </div>
    <select value={difficulty} onChange={(e) => onDifficultyChange(e.target.value)} className="input-field sm:w-40">
      <option value="">All Difficulties</option>
      {DIFFICULTIES.map((d) => (
        <option key={d} value={d}>
          {d}
        </option>
      ))}
    </select>
    <select value={result} onChange={(e) => onResultChange(e.target.value)} className="input-field sm:w-40">
      <option value="">All Results</option>
      {RESULTS.map((r) => (
        <option key={r} value={r}>
          {r}
        </option>
      ))}
    </select>
  </div>
);

export default SearchAndFilterBar;
