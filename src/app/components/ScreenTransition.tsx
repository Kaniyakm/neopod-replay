import React, { ReactNode } from 'react';

interface ScreenTransitionProps {
  children: ReactNode;
  transitionKey: string;
}

export function ScreenTransition({ children, transitionKey }: ScreenTransitionProps) {
  return (
    <div 
      key={transitionKey}
      className="h-full animate-in fade-in slide-in-from-right-2 duration-200"
    >
      {children}
    </div>
  );
}
