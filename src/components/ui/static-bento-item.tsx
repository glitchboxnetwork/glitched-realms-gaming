import React, { ReactNode } from 'react';

type BentoProps = {
  className?: string;
  children: ReactNode;
};

const StaticBentoItem = ({ className, children }: BentoProps) => {
  return (
    <div className={`bento-item ${className || ''}`}>
      {children}
    </div>
  );
};

export { StaticBentoItem };