import React from 'react';
import './Card.css';

const Card = ({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md',
  onClick
}) => {
  const classes = [
    'traveloop-card',
    hover ? 'card-hover' : '',
    `card-pad-${padding}`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick} role={onClick ? 'button' : undefined}>
      {children}
    </div>
  );
};

export default Card;
