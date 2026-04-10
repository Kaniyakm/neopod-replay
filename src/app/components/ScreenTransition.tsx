import React, { ReactNode } from 'react';

interface ScreenTransitionProps {
  children: ReactNode;
  transitionKey: string;
}

export function ScreenTransition({ children, transitionKey }: ScreenTransitionProps) {
  return (
    <div
      key={transitionKey}
      style={{ height: '100%', animation: 'fadeSlide 0.18s ease-out both' }}
    >
      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateX(6px); }
          to   { opacity: 1; transform: translateX(0);   }
        }
      `}</style>
      {children}
    </div>
  );
}