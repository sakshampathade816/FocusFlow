import React from 'react';

const ChatIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={className}
        viewBox="0 0 24 24" 
        fill="currentColor"
    >
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9.47 13.12L7.33 11l-2.14 2.12L6.32 12l-1.13-1.12L7.33 8.75l2.14 2.13L8.34 12l1.13 1.12zM17.67 11l-2.14-2.12L16.67 10l1.13-1.12-2.14-2.13L14.53 8.75l2.14 2.13L15.54 12l1.13 1.12L18.81 11z"/>
    </svg>
);

export default ChatIcon;
