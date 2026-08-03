import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { CompanyStat } from '../types';
import CmsPageView from '../components/CmsPageView';
import StatCounter from '../components/StatCounter';
import TrustBadges from '../components/TrustBadges';

export default function About() {
  const [stats, setStats] = useState<CompanyStat[]>([]);

  useEffect(() => {
    supabase
      .from('company_stats')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data) setStats(data as CompanyStat[]);
      });
  }, []);

  return (
    <>
      <CmsPageView slug="about" fallbackTitle="About Us" fallbackSubtitle="The journey of Fashion Avenue Style" />

      {stats.length > 0 && (
        <section className="bg-ink-950 text-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
              {stats.map((stat) => (
                <StatCounter key={stat.id} stat={stat} />
              ))}
            </div>
          </div>
        </section>
      )}

      <TrustBadges />
    </>
  );
}
