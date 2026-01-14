import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  title,
  footer,
}) => {
  return (
    <div className={`dashboard-card ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-[#2d2d2d]">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
      )}
      <div className="px-6 py-4 text-gray-300">{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-[#2d2d2d] bg-[#252525]">
          {footer}
        </div>
      )}
    </div>
  );
};

