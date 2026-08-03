import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { TrustBadge } from '../types';
import * as Icons from 'lucide-react';

export default function TrustBadges() {
  const [badges, setBadges] = useState<TrustBadge[]>([]);

  useEffect(() => {
    supabase
      .from('trust_badges')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data) setBadges(data as TrustBadge[]);
      });
  }, []);

  if (badges.length === 0) return null;

  return (
    <section className="bg-ink-50 border-y border-ink-100">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 sm:gap-6">
          {badges.map((badge) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[badge.icon] || Icons.ShieldCheck;
            return (
              <div key={badge.id} className="flex flex-col items-center text-center group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-ink-100 flex items-center justify-center text-gold-500 group-hover:border-gold-300 group-hover:shadow-sm transition-all duration-300">
                  <Icon size={20} className="sm:w-6 sm:h-6" />
                </div>
                <h4 className="mt-2 text-xs sm:text-sm font-semibold text-ink-900">{badge.title}</h4>
                {badge.description && (
                  <p className="hidden sm:block text-xs text-ink-500 mt-0.5 leading-snug">{badge.description}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
