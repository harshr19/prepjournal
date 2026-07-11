import React from 'react';

const Input = React.forwardRef(({ label, error, ...rest }, ref) => {
  return (
    <div>
      {label && <label className="label-text">{label}</label>}
      <input ref={ref} className="input-field" {...rest} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
