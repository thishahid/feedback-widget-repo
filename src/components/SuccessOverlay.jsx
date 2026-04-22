import React from 'react';
import { Check } from 'lucide-react';

export default function SuccessOverlay({ onReset }) {
  return (
    <div className="fixed inset-0 bg-bg-primary/95 z-50 flex items-center justify-center backdrop-blur-sm animate-in">
      <div className="text-center max-w-md px-4">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-[0_0_0_0_rgba(34,197,94,0.4)] animate-pulse">
          <Check className="w-10 h-10 text-white" strokeWidth={3} />
        </div>
        <h2 className="font-display text-3xl font-bold mb-3">Thank You!</h2>
        <p className="text-text-secondary mb-8">
          Your feedback has been submitted successfully. We appreciate you taking the time to help us improve.
        </p>
        <button 
          onClick={onReset}
          className="w-full py-3 px-8 bg-accent hover:bg-accent-light text-bg-primary font-display font-semibold rounded-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-accent/20"
        >
          Submit Another
        </button>
      </div>
    </div>
  );
}