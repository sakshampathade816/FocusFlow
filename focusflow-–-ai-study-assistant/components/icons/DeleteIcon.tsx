
import React from 'react';

const DeleteIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    viewBox="0 0 20 20" 
    fill="currentColor"
  >
    <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.576l.84-10.518.148.022a.75.75 0 10.23-1.482A41.03 41.03 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 4.5a.75.75 0 01.75.75v8.5a.75.75 0 01-1.5 0v-8.5A.75.75 0 0110 4.5zM7.543 4.522a.75.75 0 01.217.554v8.5a.75.75 0 01-1.5 0v-8.5a.75.75 0 011.283-.554zM12.457 4.522a.75.75 0 011.283.554v8.5a.75.75 0 01-1.5 0v-8.5a.75.75 0 01.217-.554z" clipRule="evenodd" />
  </svg>
);

export default DeleteIcon;
