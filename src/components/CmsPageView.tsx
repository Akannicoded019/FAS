import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { CmsPage, CmsSection } from '../types';
import PageHeader from './PageHeader';
import LoadingSpinner from './LoadingSpinner';
import * as Icons from 'lucide-react';

interface CmsPageViewProps {
  slug: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
}

export default function CmsPageView({ slug, fallbackTitle, fallbackSubtitle }: CmsPageViewProps) {
  const [page, setPage] = useState<CmsPage | null>(null);
  const [sections, setSections] = useState<CmsSection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('cms_pages')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setPage(data as CmsPage);
          supabase
            .from('cms_sections')
            .select('*')
            .eq('page_id', data.id)
            .eq('is_active', true)
            .order('sort_order')
            .then(({ data: secData }) => {
              if (secData) setSections(secData as CmsSection[]);
              setLoading(false);
            });
        } else {
          setLoading(false);
        }
      });
  }, [slug]);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title={page?.hero_title || fallbackTitle}
        subtitle={page?.hero_subtitle || fallbackSubtitle}
      />
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {sections.map((section, index) => {
            const Icon = section.icon
              ? (Icons as unknown as Record<string, Icons.LucideIcon>)[section.icon] || Icons.FileText
              : null;
            return (
              <div
                key={section.id}
                className={`animate-fade-up ${index % 2 === 1 ? 'bg-ink-50 rounded-xl p-6 sm:p-8' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {Icon && (
                  <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 mb-4">
                    <Icon size={20} />
                  </div>
                )}
                <h2 className="font-serif text-2xl font-bold text-ink-900 mb-3">{section.title}</h2>
                {section.subtitle && <p className="text-ink-500 mb-4 italic">{section.subtitle}</p>}
                <p className="text-ink-600 leading-relaxed whitespace-pre-line">{section.body}</p>
              </div>
            );
          })}
          {sections.length === 0 && (
            <p className="text-center text-ink-500 py-12">Content coming soon. Please check back later.</p>
          )}
        </div>
      </div>
    </>
  );
}
