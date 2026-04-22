import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Stats() {
  const [stats, setStats] = useState({
    total: 0,
    avgRating: '0.0',
    responseRate: '98%' // Static as requested by design, or calculated if data permits
  });

  useEffect(() => {
    async function fetchStats() {
      // Fetch count and average rating directly from feedback table
      // This ensures stats work immediately even if analytics table hasn't triggered yet
      const { data, error } = await supabase
        .from('feedback')
        .select('rating');

      if (!error && data) {
        const total = data.length;
        const avg = total > 0 
          ? (data.reduce((acc, curr) => acc + curr.rating, 0) / total).toFixed(1) 
          : '0.0';
        
        setStats(prev => ({ ...prev, total, avgRating: avg }));
      }
    }
    fetchStats();
  }, []);

  return (
    <section className="py-8 px-4 mb-12">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-3 gap-8 animate-in delay-4">
          <div className="text-center">
            <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">
              {stats.total.toLocaleString()}
            </div>
            <div className="text-text-muted text-sm mt-1">Feedbacks Received</div>
          </div>
          <div className="text-center">
            <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">
              {stats.avgRating}
            </div>
            <div className="text-text-muted text-sm mt-1">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-br from-accent to-accent-light bg-clip-text text-transparent">
              {stats.responseRate}
            </div>
            <div className="text-text-muted text-sm mt-1">Response Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}