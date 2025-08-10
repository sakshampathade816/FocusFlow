import React from 'react';

const TrackerIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M12 20V10"/>
    <path d="M18 20V4"/>
    <path d="M6 20V16"/>
  </svg>
);

export default TrackerIcon;