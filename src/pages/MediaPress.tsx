import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { MediaItem } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import { Newspaper, Award, Mic, ExternalLink, Calendar } from 'lucide-react';

const typeIcons: Record<string, typeof Newspaper> = {
  news: Newspaper,
  'press-release': Newspaper,
  interview: Mic,
  award: Award,
  gallery: Newspaper,
};

const typeLabels: Record<string, string> = {
  news: 'News',
  'press-release': 'Press Release',
  interview: 'Interview',
  award: 'Award',
  gallery: 'Gallery',
};

export default function MediaPress() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('media_items')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data) setItems(data as MediaItem[]);
        setLoading(false);
      });
  }, []);

  const filtered = activeFilter === 'all' ? items : items.filter((i) => i.type === activeFilter);
  const types = Array.from(new Set(items.map((i) => i.type)));

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title="Media & Press"
        subtitle="News, press releases, awards, and media coverage"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Media & Press' }]}
      />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {/* Filter */}
        {types.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeFilter === 'all' ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'}`}
            >
              All
            </button>
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setActiveFilter(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeFilter === type ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'}`}
              >
                {typeLabels[type] || type}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="text-center text-ink-500 py-12">No media items yet. Check back soon.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {filtered.map((item) => {
              const Icon = typeIcons[item.type] || Newspaper;
              return (
                <div key={item.id} className="card overflow-hidden hover:shadow-md transition-shadow">
                  {item.image_url && (
                    <div className="h-48 overflow-hidden bg-ink-100">
                      <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={16} className="text-gold-500" />
                      <span className="text-xs font-medium text-gold-600 uppercase tracking-wide">
                        {typeLabels[item.type] || item.type}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-ink-900 mb-1">{item.title}</h3>
                    {item.outlet && <p className="text-xs text-ink-400 mb-2">{item.outlet}</p>}
                    {item.published_date && (
                      <p className="text-xs text-ink-400 flex items-center gap-1.5 mb-3">
                        <Calendar size={14} /> {new Date(item.published_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    )}
                    {item.excerpt && <p className="text-sm text-ink-600 leading-relaxed mb-3">{item.excerpt}</p>}
                    {item.body && <p className="text-sm text-ink-500 leading-relaxed mb-3">{item.body}</p>}
                    {item.external_url && (
                      <a href={item.external_url} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-600 hover:text-gold-700 font-medium inline-flex items-center gap-1">
                        Read more <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
