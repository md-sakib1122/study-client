import React from 'react';

function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-200px)]">
      <div className="relative w-20 h-20">
        {/* Outer pulsating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-[var(--primary-color)] animate-ping"></div>

        {/* Inner rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-[var(--primary-color)] animate-spin"></div>

        {/* Center circle */}
        <div className="absolute inset-3 rounded-full bg-[var(--primary-color)] dark:bg-white"></div>
      </div>
    </div>
  );
}

export default LoadingSpinner;
