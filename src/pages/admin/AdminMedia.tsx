import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { MediaItem } from '../../types';
import { Plus, Edit3, Trash2, Save, X } from 'lucide-react';

const mediaTypes = [
  { value: 'news', label: 'News' },
  { value: 'press-release', label: 'Press Release' },
  { value: 'interview', label: 'Interview' },
  { value: 'award', label: 'Award' },
  { value: 'gallery', label: 'Gallery' },
];

export default function AdminMedia() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<MediaItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from('media_items').select('*').order('sort_order').then(({ data }) => {
      if (data) setItems(data as MediaItem[]);
      setLoading(false);
    });
  }, []);

  const reload = () => {
    supabase.from('media_items').select('*').order('sort_order').then(({ data }) => {
      if (data) setItems(data as MediaItem[]);
    });
  };

  const handleSave = async (item: Partial<MediaItem>) => {
    setSaving(true);
    if (item.id) {
      const { error } = await supabase.from('media_items').update({
        title: item.title, type: item.type, excerpt: item.excerpt, body: item.body,
        image_url: item.image_url, external_url: item.external_url, outlet: item.outlet,
        published_date: item.published_date, is_active: item.is_active, sort_order: item.sort_order,
      }).eq('id', item.id);
      if (!error) { setEditing(null); reload(); }
    } else {
      const { error } = await supabase.from('media_items').insert({
        title: item.title || '', type: item.type || 'news', excerpt: item.excerpt || null,
        body: item.body || null, image_url: item.image_url || null, external_url: item.external_url || null,
        outlet: item.outlet || null, published_date: item.published_date || null,
        is_active: item.is_active ?? true, sort_order: item.sort_order ?? 0,
      });
      if (!error) { setCreating(false); reload(); }
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this media item?')) return;
    const { error } = await supabase.from('media_items').delete().eq('id', id);
    if (!error) reload();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold text-ink-900">Media & Press</h1>
        <button onClick={() => setCreating(true)} className="btn-primary"><Plus size={16} className="inline mr-1" /> Add Media</button>
      </div>

      {creating && <MediaEditor item={null} onSave={handleSave} onCancel={() => setCreating(false)} saving={saving} />}

      <div className="grid sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id}>
            {editing?.id === item.id ? (
              <MediaEditor item={item} onSave={handleSave} onCancel={() => setEditing(null)} saving={saving} />
            ) : (
              <div className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="badge badge-gold">{mediaTypes.find((t) => t.value === item.type)?.label || item.type}</span>
                    <h3 className="font-serif text-lg font-semibold text-ink-900 mt-2">{item.title}</h3>
                    {item.outlet && <p className="text-xs text-ink-400 mt-1">{item.outlet}</p>}
                    {item.excerpt && <p className="text-sm text-ink-500 mt-1 line-clamp-2">{item.excerpt}</p>}
                    {!item.is_active && <span className="badge badge-ink mt-2">Hidden</span>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(item)} className="text-ink-400 hover:text-gold-600"><Edit3 size={16} /></button>
                    <button onClick={() => handleDelete(item.id)} className="text-ink-400 hover:text-red-600"><Trash2 size={16} /></button>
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

function MediaEditor({ item, onSave, onCancel, saving }: {
  item: MediaItem | null;
  onSave: (m: Partial<MediaItem>) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState({
    title: item?.title || '', type: item?.type || 'news', excerpt: item?.excerpt || '',
    body: item?.body || '', image_url: item?.image_url || '', external_url: item?.external_url || '',
    outlet: item?.outlet || '', published_date: item?.published_date || '',
    is_active: item?.is_active ?? true, sort_order: item?.sort_order ?? 0,
  });

  return (
    <div className="card p-4 border-2 border-gold-200 mb-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-ink-900 text-sm">{item ? 'Edit Media' : 'New Media Item'}</h3>
        <button onClick={onCancel} className="text-ink-400 hover:text-ink-900"><X size={18} /></button>
      </div>
      <div className="space-y-3">
        <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field text-sm" />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field text-sm">
          {mediaTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <input type="text" placeholder="Outlet / Publication" value={form.outlet} onChange={(e) => setForm({ ...form, outlet: e.target.value })} className="input-field text-sm" />
        <div>
          <label className="text-xs text-ink-500">Published Date</label>
          <input type="date" value={form.published_date} onChange={(e) => setForm({ ...form, published_date: e.target.value })} className="input-field text-sm" />
        </div>
        <textarea rows={2} placeholder="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="input-field text-sm resize-none" />
        <textarea rows={4} placeholder="Full content (optional)" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="input-field text-sm resize-none" />
        <input type="url" placeholder="Image URL (optional)" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="input-field text-sm" />
        <input type="url" placeholder="External link (optional)" value={form.external_url} onChange={(e) => setForm({ ...form, external_url: e.target.value })} className="input-field text-sm" />
        <div className="flex items-center gap-3">
          <label className="text-sm text-ink-600">Active:</label>
          <select value={form.is_active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })} className="input-field text-sm max-w-[100px]">
            <option value="true">Yes</option><option value="false">No</option>
          </select>
        </div>
        <button onClick={() => onSave({ ...form, id: item?.id, published_date: form.published_date || null })} disabled={saving} className="btn-primary w-full text-sm">
          {saving ? 'Saving...' : 'Save'}{!saving && <Save size={14} className="inline ml-1" />}
        </button>
      </div>
    </div>
  );
}
