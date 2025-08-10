import React from 'react';

const QuizIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9.5 22a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-5z"/>
    <path d="M12 19.5V17"/>
    <path d="M17 14l2-2.5-2-2.5"/>
    <path d="M19 11.5H7.5a4.5 4.5 0 1 1 0-9H11"/>
    <path d="M14 2.5l-2.5 2.5L9 2.5"/>
  </svg>
);

export default QuizIcon;
