
import React from 'react';

const LoadingIcon: React.FC = () => (
  <div className="flex items-center justify-center space-x-2">
    <div className="w-2 h-2 rounded-full animate-pulse bg-sky-300"></div>
    <div className="w-2 h-2 rounded-full animate-pulse bg-sky-300" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-2 h-2 rounded-full animate-pulse bg-sky-300" style={{ animationDelay: '0.4s' }}></div>
  </div>
);

export default LoadingIcon;
