import React from 'react';

const Select = React.forwardRef(({ label, error, options = [], ...rest }, ref) => {
  return (
    <div>
      {label && <label className="label-text">{label}</label>}
      <select ref={ref} className="input-field" {...rest}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
