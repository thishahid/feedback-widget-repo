import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Star } from 'lucide-react';
import '../index.css';

export default function FeedbackForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'product',
    rating: null,
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const categories = ['product', 'service', 'support', 'website', 'other'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name || formData.name.length < 2) newErrors.name = 'Please enter your name';
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.subject || formData.subject.length < 5) newErrors.subject = 'Subject too short';
    if (!formData.message || formData.message.length < 20) newErrors.message = 'Message must be at least 20 characters';
    if (!formData.rating) newErrors.rating = 'Please select a rating';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const { error } = await supabase
        .from('feedback')
        .insert([{
          customer_name: formData.name,
          customer_email: formData.email,
          category: formData.category,
          rating: parseInt(formData.rating),
          subject: formData.subject,
          message: formData.message,
          source: 'web_form',
          user_agent: navigator.userAgent
        }]);

      if (error) throw error;
      onSuccess();
    } catch (error) {
      console.error('Submission error:', error);
      setErrors({ submit: error.message || 'Failed to submit feedback' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card p-8 md:p-10 animate-in delay-5">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Your Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`input-field w-full ${errors.name ? 'border-error' : ''}`}
              placeholder="John Doe"
            />
            {errors.name && <p className="text-error text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`input-field w-full ${errors.email ? 'border-error' : ''}`}
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-error text-xs mt-1">{errors.email}</p>}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-3">Feedback Category</label>
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, category: cat }))}
                className={`category-pill capitalize px-5 py-2 rounded-full border border-surface-border transition-all ${
                  formData.category === cat 
                    ? 'bg-accent text-bg-primary border-accent' 
                    : 'text-text-secondary hover:border-accent hover:text-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-3">How would you rate your experience?</label>
          <div className="flex gap-2">
            {[5, 4, 3, 2, 1].map(star => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                className={`p-2 transition-all ${formData.rating >= star ? 'text-accent drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'text-surface-border'}`}
              >
                <Star className={`w-9 h-9 ${formData.rating >= star ? 'fill-current' : ''}`} strokeWidth={1.5} />
              </button>
            ))}
          </div>
          {errors.rating && <p className="text-error text-xs mt-2">{errors.rating}</p>}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-text-secondary mb-2">Subject</label>
          <input 
            type="text" 
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={`input-field w-full ${errors.subject ? 'border-error' : ''}`}
            placeholder="Brief summary of your feedback"
          />
          {errors.subject && <p className="text-error text-xs mt-1">{errors.subject}</p>}
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-text-secondary mb-2">Your Feedback</label>
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={`input-field w-full min-h-[120px] ${errors.message ? 'border-error' : ''}`}
            rows="5"
            placeholder="Tell us more about your experience..."
          />
          <div className="flex justify-between mt-2">
            {errors.message && <p className="text-error text-xs">{errors.message}</p>}
            <p className="text-text-muted text-xs ml-auto">{formData.message.length}/1000</p>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="btn-submit w-full py-4 bg-gradient-to-r from-accent to-accent-light rounded-xl text-bg-primary font-display font-semibold text-lg relative overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span className={`relative z-10 ${loading ? 'opacity-0' : ''}`}>Submit Feedback</span>
          {loading && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="spinner w-6 h-6 border-3 border-bg-primary/30 border-t-bg-primary rounded-full"></span>
            </span>
          )}
        </button>

        {errors.submit && (
          <div className="mt-4 p-3 bg-error/10 border border-error text-error text-sm text-center rounded-lg">
            {errors.submit}
          </div>
        )}
      </form>
    </div>
  );
}