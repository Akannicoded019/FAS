import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { CmsPage, CmsSection } from '../types';
import PageHeader from './PageHeader';
import CollapsibleSection from './CollapsibleSection';
import LoadingSpinner from './LoadingSpinner';
import * as Icons from 'lucide-react';

interface LegalPageProps {
  slug: string;
  title: string;
  subtitle: string;
}

export default function LegalPage({ slug, title, subtitle }: LegalPageProps) {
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
      <PageHeader title={page?.hero_title || title} subtitle={page?.hero_subtitle || subtitle} />
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        <div className="space-y-3">
          {sections.map((section, index) => {
            const Icon = section.icon
              ? (Icons as unknown as Record<string, Icons.LucideIcon>)[section.icon] || Icons.FileText
              : Icons.FileText;
            return (
              <CollapsibleSection
                key={section.id}
                title={section.title || ''}
                icon={<Icon size={20} />}
                defaultOpen={index === 0}
              >
                {section.body}
              </CollapsibleSection>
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
