import React from 'react';
import './Input.css';

const Input = ({ 
  label, 
  id, 
  error, 
  className = '', 
  icon: Icon,
  fullWidth = true,
  ...props 
}) => {
  const containerClasses = [
    'input-container',
    fullWidth ? 'input-full' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <div className="input-wrapper">
        {Icon && <Icon className="input-icon" size={18} />}
        <input 
          id={id} 
          className={`traveloop-input ${Icon ? 'has-icon' : ''} ${error ? 'has-error' : ''}`}
          {...props} 
        />
      </div>
      {error && <span className="input-error">{error}</span>}
    </div>
  );
};

export default Input;
