import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Faq, FaqCategory } from '../../types';
import { Plus, Edit3, Trash2, Save, X, Search } from 'lucide-react';

export default function AdminFAQs() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [categories, setCategories] = useState<FaqCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Faq | null>(null);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      supabase.from('faq_categories').select('*').order('sort_order'),
      supabase.from('faqs').select('*, faq_categories(*)').order('sort_order'),
    ]).then(([catRes, faqRes]) => {
      if (catRes.data) setCategories(catRes.data as FaqCategory[]);
      if (faqRes.data) setFaqs(faqRes.data as Faq[]);
      setLoading(false);
    });
  }, []);

  const filtered = faqs.filter((f) =>
    f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async (faq: Partial<Faq>) => {
    setSaving(true);
    if (faq.id) {
      const { error } = await supabase.from('faqs').update({
        question: faq.question,
        answer: faq.answer,
        category_id: faq.category_id,
        sort_order: faq.sort_order,
        is_active: faq.is_active,
        updated_at: new Date().toISOString(),
      }).eq('id', faq.id);
      if (!error) { setEditing(null); reloadFaqs(); }
    } else {
      const { error } = await supabase.from('faqs').insert({
        question: faq.question || '',
        answer: faq.answer || '',
        category_id: faq.category_id || null,
        sort_order: faq.sort_order || 0,
        is_active: faq.is_active ?? true,
      });
      if (!error) { setCreating(false); reloadFaqs(); }
    }
    setSaving(false);
  };

  const reloadFaqs = () => {
    supabase.from('faqs').select('*, faq_categories(*)').order('sort_order').then(({ data }) => {
      if (data) setFaqs(data as Faq[]);
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this FAQ?')) return;
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (!error) reloadFaqs();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-ink-900 mb-6">FAQ Management</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search FAQs..." className="input-field pl-12" />
        </div>
        <button onClick={() => setCreating(true)} className="btn-primary whitespace-nowrap">
          <Plus size={16} className="inline mr-1" /> Add FAQ
        </button>
      </div>

      {creating && <FaqEditor faq={null} categories={categories} onSave={handleSave} onCancel={() => setCreating(false)} saving={saving} />}

      <div className="space-y-2">
        {filtered.map((faq) => (
          <div key={faq.id}>
            {editing?.id === faq.id ? (
              <FaqEditor faq={faq} categories={categories} onSave={handleSave} onCancel={() => setEditing(null)} saving={saving} />
            ) : (
              <div className="card p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {faq.faq_categories && <span className="badge badge-gold">{faq.faq_categories.name}</span>}
                      {!faq.is_active && <span className="badge badge-ink">Hidden</span>}
                    </div>
                    <p className="font-medium text-ink-900 text-sm">{faq.question}</p>
                    <p className="text-sm text-ink-500 mt-1 line-clamp-2">{faq.answer}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => setEditing(faq)} className="text-ink-400 hover:text-gold-600"><Edit3 size={16} /></button>
                    <button onClick={() => handleDelete(faq.id)} className="text-ink-400 hover:text-red-600"><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqEditor({ faq, categories, onSave, onCancel, saving }: {
  faq: Faq | null;
  categories: FaqCategory[];
  onSave: (f: Partial<Faq>) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState({
    question: faq?.question || '',
    answer: faq?.answer || '',
    category_id: faq?.category_id || '',
    sort_order: faq?.sort_order ?? 0,
    is_active: faq?.is_active ?? true,
  });

  return (
    <div className="card p-4 mb-3 border-2 border-gold-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-ink-900 text-sm">{faq ? 'Edit FAQ' : 'New FAQ'}</h3>
        <button onClick={onCancel} className="text-ink-400 hover:text-ink-900"><X size={18} /></button>
      </div>
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">Question</label>
          <input type="text" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} className="input-field text-sm" placeholder="Question" />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">Answer</label>
          <textarea rows={3} value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} className="input-field text-sm resize-none" placeholder="Answer" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Category</label>
            <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value || '' })} className="input-field text-sm">
              <option value="">None</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Sort Order</label>
            <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} className="input-field text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Active</label>
            <select value={form.is_active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })} className="input-field text-sm">
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
        </div>
        <button onClick={() => onSave({ ...form, id: faq?.id, category_id: form.category_id || null })} disabled={saving} className="btn-primary w-full text-sm">
          {saving ? 'Saving...' : 'Save FAQ'}
          {!saving && <Save size={14} className="inline ml-1" />}
        </button>
      </div>
    </div>
  );
}
