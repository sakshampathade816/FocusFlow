import React from 'react';

const FlashcardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={className}
        viewBox="0 0 24 24" 
        fill="currentColor"
    >
        <path d="M18.5,2H9.5C8.67,2,8,2.67,8,3.5v11C8,15.33,8.67,16,9.5,16h9c0.83,0,1.5-0.67,1.5-1.5v-11C20.5,2.67,19.83,2,18.5,2z M18.5,14h-9c-0.28,0-0.5-0.22-0.5-0.5v-10C9,3.22,9.22,3,9.5,3h9C18.78,3,19,3.22,19,3.5v10c0,0.28-0.22,0.5-0.5,0.5z"/>
        <path d="M6.5,6H5.78C5.08,6,4.72,6.54,4.9,7.18L6.25,11.5l1.35,4.32C7.79,16.46,8.15,17,8.85,17H9v2H7c-1.1,0-2-0.9-2-2l-1.7-5.45c-0.07-0.23-0.1-0.47-0.1-0.7V7.5C3.2,6.67,3.87,6,4.7,6h1.8V6z"/>
    </svg>
);

export default FlashcardIcon;