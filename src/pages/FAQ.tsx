import { useEffect, useState, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import type { Faq, FaqCategory } from '../types';
import PageHeader from '../components/PageHeader';
import { Search, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FAQ() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [categories, setCategories] = useState<FaqCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      supabase.from('faq_categories').select('*').order('sort_order'),
      supabase.from('faqs').select('*, faq_categories(*)').eq('is_active', true).order('sort_order'),
    ]).then(([catRes, faqRes]) => {
      if (catRes.data) setCategories(catRes.data as FaqCategory[]);
      if (faqRes.data) setFaqs(faqRes.data as Faq[]);
      setLoading(false);
    });
  }, []);

  const filteredFaqs = useMemo(() => {
    let result = faqs;
    if (activeCategory !== 'all') {
      const cat = categories.find((c) => c.slug === activeCategory);
      if (cat) result = result.filter((f) => f.category_id === cat.id);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      );
    }
    return result;
  }, [faqs, activeCategory, categories, searchQuery]);

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Find quick answers to common questions"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {/* Search */}
        <div className="relative mb-6">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions..."
            className="input-field pl-12"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === 'all' ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === cat.slug ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        {loading ? (
          <p className="text-center text-ink-500 py-12">Loading FAQs...</p>
        ) : filteredFaqs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-ink-500 mb-4">No questions found matching your search.</p>
            <Link to="/contact" className="text-gold-600 hover:text-gold-700 font-medium text-sm">
              Contact us directly
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFaqs.map((faq) => (
              <div key={faq.id} className="card overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between px-4 sm:px-6 py-4 text-left hover:bg-ink-50 transition-colors"
                  aria-expanded={openId === faq.id}
                >
                  <span className="font-medium text-ink-900 text-sm sm:text-base pr-4">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-ink-400 flex-shrink-0 transition-transform duration-300 ${openId === faq.id ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${openId === faq.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 sm:px-6 pb-4 text-ink-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Still Need Help */}
        <div className="mt-8 text-center bg-ink-50 rounded-xl p-6">
          <p className="text-ink-600 mb-3">Still have questions?</p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="btn-primary text-sm">Contact Us</Link>
            <Link to="/customer-care" className="btn-outline text-sm">Customer Care</Link>
          </div>
        </div>
      </div>
    </>
  );
}
