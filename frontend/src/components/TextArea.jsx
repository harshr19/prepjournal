import React from 'react';

const TextArea = React.forwardRef(({ label, error, rows = 3, ...rest }, ref) => {
  return (
    <div>
      {label && <label className="label-text">{label}</label>}
      <textarea ref={ref} rows={rows} className="input-field resize-none" {...rest} />
      {error && <p className="error-text">{error}</p>}
    </div>
  );
});

TextArea.displayName = 'TextArea';

export default TextArea;
