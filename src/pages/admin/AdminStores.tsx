import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { StoreLocation } from '../../types';
import { Plus, Edit3, Trash2, Save, X } from 'lucide-react';

export default function AdminStores() {
  const [stores, setStores] = useState<StoreLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<StoreLocation | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from('store_locations').select('*').order('sort_order').then(({ data }) => {
      if (data) setStores(data as StoreLocation[]);
      setLoading(false);
    });
  }, []);

  const handleSave = async (store: Partial<StoreLocation>) => {
    setSaving(true);
    if (store.id) {
      const { error } = await supabase.from('store_locations').update({
        name: store.name, address_line1: store.address_line1, address_line2: store.address_line2,
        city: store.city, state: store.state, postal_code: store.postal_code, country: store.country,
        phone: store.phone, email: store.email, hours: store.hours, map_embed_url: store.map_embed_url,
        is_active: store.is_active, sort_order: store.sort_order,
      }).eq('id', store.id);
      if (!error) { setEditing(null); reload(); }
    } else {
      const { error } = await supabase.from('store_locations').insert({
        name: store.name || '', address_line1: store.address_line1 || '', address_line2: store.address_line2 || null,
        city: store.city || '', state: store.state || '', postal_code: store.postal_code || null, country: store.country || 'Nigeria',
        phone: store.phone || null, email: store.email || null, hours: store.hours || 'Open 24 Hours',
        map_embed_url: store.map_embed_url || null, is_active: store.is_active ?? true, sort_order: store.sort_order ?? 0,
      });
      if (!error) { setCreating(false); reload(); }
    }
    setSaving(false);
  };

  const reload = () => {
    supabase.from('store_locations').select('*').order('sort_order').then(({ data }) => {
      if (data) setStores(data as StoreLocation[]);
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this store location?')) return;
    const { error } = await supabase.from('store_locations').delete().eq('id', id);
    if (!error) reload();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold text-ink-900">Store Locations</h1>
        <button onClick={() => setCreating(true)} className="btn-primary"><Plus size={16} className="inline mr-1" /> Add Store</button>
      </div>

      {creating && <StoreEditor store={null} onSave={handleSave} onCancel={() => setCreating(false)} saving={saving} />}

      <div className="grid sm:grid-cols-2 gap-4">
        {stores.map((store) => (
          <div key={store.id}>
            {editing?.id === store.id ? (
              <StoreEditor store={store} onSave={handleSave} onCancel={() => setEditing(null)} saving={saving} />
            ) : (
              <div className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink-900">{store.name}</h3>
                    <p className="text-sm text-ink-500 mt-1">{store.address_line1}, {store.city}, {store.state}</p>
                    {store.phone && <p className="text-xs text-ink-400 mt-1">{store.phone}</p>}
                    <p className="text-xs text-green-600 mt-1">{store.hours}</p>
                    {!store.is_active && <span className="badge badge-ink mt-2">Hidden</span>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(store)} className="text-ink-400 hover:text-gold-600"><Edit3 size={16} /></button>
                    <button onClick={() => handleDelete(store.id)} className="text-ink-400 hover:text-red-600"><Trash2 size={16} /></button>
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

function StoreEditor({ store, onSave, onCancel, saving }: {
  store: StoreLocation | null;
  onSave: (s: Partial<StoreLocation>) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState({
    name: store?.name || '', address_line1: store?.address_line1 || '', address_line2: store?.address_line2 || '',
    city: store?.city || '', state: store?.state || '', postal_code: store?.postal_code || '', country: store?.country || 'Nigeria',
    phone: store?.phone || '', email: store?.email || '', hours: store?.hours || 'Open 24 Hours',
    map_embed_url: store?.map_embed_url || '', is_active: store?.is_active ?? true, sort_order: store?.sort_order ?? 0,
  });

  return (
    <div className="card p-4 border-2 border-gold-200 mb-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-ink-900 text-sm">{store ? 'Edit Store' : 'New Store'}</h3>
        <button onClick={onCancel} className="text-ink-400 hover:text-ink-900"><X size={18} /></button>
      </div>
      <div className="space-y-3">
        <input type="text" placeholder="Store name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field text-sm" />
        <input type="text" placeholder="Address line 1" value={form.address_line1} onChange={(e) => setForm({ ...form, address_line1: e.target.value })} className="input-field text-sm" />
        <input type="text" placeholder="Address line 2 (optional)" value={form.address_line2} onChange={(e) => setForm({ ...form, address_line2: e.target.value })} className="input-field text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <input type="text" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field text-sm" />
          <input type="text" placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="input-field text-sm" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="text" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field text-sm" />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field text-sm" />
        </div>
        <input type="text" placeholder="Hours (e.g. Open 24 Hours)" value={form.hours} onChange={(e) => setForm({ ...form, hours: e.target.value })} className="input-field text-sm" />
        <input type="url" placeholder="Google Maps Embed URL" value={form.map_embed_url} onChange={(e) => setForm({ ...form, map_embed_url: e.target.value })} className="input-field text-sm" />
        <div className="flex items-center gap-3">
          <label className="text-sm text-ink-600">Active:</label>
          <select value={form.is_active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })} className="input-field text-sm max-w-[100px]">
            <option value="true">Yes</option><option value="false">No</option>
          </select>
        </div>
        <button onClick={() => onSave({ ...form, id: store?.id })} disabled={saving} className="btn-primary w-full text-sm">
          {saving ? 'Saving...' : 'Save Store'}{!saving && <Save size={14} className="inline ml-1" />}
        </button>
      </div>
    </div>
  );
}
