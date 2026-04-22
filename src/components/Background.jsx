import React from 'react';

export default function Background() {
  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface/50 via-bg-primary to-bg-primary opacity-50" />
      
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30" 
           style={{
             backgroundImage: `
               linear-gradient(var(--color-surface-border) 1px, transparent 1px),
               linear-gradient(90deg, var(--color-surface-border) 1px, transparent 1px)
             `,
             backgroundSize: '60px 60px',
             maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)'
           }} 
      />

      <div className="orb fixed rounded-full blur-[80px] opacity-50 pointer-events-none z-0 w-[400px] h-[400px] bg-accent top-[-200px] right-[-100px] animate-float-1" />
      <div className="orb fixed rounded-full blur-[80px] opacity-50 pointer-events-none z-0 w-[300px] h-[300px] bg-indigo-500 bottom-[-150px] left-[-100px] animate-float-2" />
    </>
  );
}