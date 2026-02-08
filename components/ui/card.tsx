import React from 'react';
import clsx from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-white rounded-xl shadow border border-gray-200 p-4',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
