import React, { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const borderColor = type === 'error' ? 'border-error' : 'border-success';
  const Icon = type === 'error' ? AlertCircle : AlertCircle; // Using same icon for simplicity, diff color

  return (
    <div className={`fixed bottom-6 right-6 p-4 bg-surface border ${borderColor} rounded-xl flex items-center gap-3 z-50 transition-all duration-300 animate-in shadow-2xl`}>
      <Icon className={`w-5 h-5 ${type === 'error' ? 'text-error' : 'text-success'}`} />
      <span className="text-sm">{message}</span>
    </div>
  );
}