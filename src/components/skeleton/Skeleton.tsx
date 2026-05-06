import React from 'react';
import styles from './Skeleton.module.css';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  circle?: boolean;
  count?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  width = '100%', 
  height = '16px', 
  className = '', 
  circle = false,
  count = 1 
}) => {
  const skeletons = Array.from({ length: count });
  
  return (
    <>
      {skeletons.map((_, i) => (
        <div
          key={i}
          className={`${styles.skeleton} ${circle ? styles.circle : ''} ${className}`}
          style={{
            width: typeof width === 'number' ? `${width}px` : width,
            height: typeof height === 'number' ? `${height}px` : height,
          }}
        />
      ))}
    </>
  );
};
