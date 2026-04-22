import React, { useState } from 'react';
import Background from './components/Background';
import Stats from './components/Stats';
import FeedbackForm from './components/FeedbackForm';
import SuccessOverlay from './components/SuccessOverlay';
import Toast from './components/Toast';

function App() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSuccess = () => {
    setShowSuccess(true);
    // Trigger a refresh of stats in parent if needed, or just let the user see success
  };

  const handleReset = () => {
    setShowSuccess(false);
  };

  return (
    <div className="relative min-h-screen">
      <Background />
      
      <main className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="pt-12 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-in delay-1">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-surface-border text-sm text-text-secondary mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                Feedback Portal
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 animate-in delay-2">
              Your Voice
              <span className="block text-accent">Shapes Our Future</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto animate-in delay-3">
              We genuinely value your experience. Share your thoughts, suggestions, or concerns 
              to help us create something extraordinary together.
            </p>
          </div>
        </header>

        {/* Stats */}
        <Stats />

        {/* Form Section */}
        <section className="pb-24 px-4">
          <div className="max-w-2xl mx-auto">
            {!showSuccess ? (
              <FeedbackForm onSuccess={handleSuccess} />
            ) : null}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-surface-border">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-sm">
              2026 Feedback Portal. All rights reserved to Shahid Khan.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-text-secondary hover:text-accent transition-colors text-sm">Privacy</a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors text-sm">Terms</a>
              <a href="#" className="text-text-secondary hover:text-accent transition-colors text-sm">Contact</a>
            </div>
          </div>
        </footer>
      </main>

      {/* Overlays */}
      {showSuccess && <SuccessOverlay onReset={handleReset} />}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}

export default App;