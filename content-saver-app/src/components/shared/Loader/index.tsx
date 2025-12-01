import React from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-4',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className={`fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white/80 backdrop-blur-sm z-50 ${className}`}>
      <div
        className={`${sizeClasses[size]} border-ocean-200 border-t-ocean-600 rounded-full animate-spin`}
      />
    </div>
  );
};

export default Loader;