import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Certificate } from '../../types';
import { Plus, Edit3, Trash2, Save, X } from 'lucide-react';
import ImageUpload from '../../components/ImageUpload';

const certTypes = [
  { value: 'cac', label: 'CAC Certificate' },
  { value: 'tax', label: 'Tax Certificate' },
  { value: 'business', label: 'Business Registration' },
  { value: 'partnership', label: 'Brand Partnership' },
  { value: 'award', label: 'Award' },
  { value: 'license', label: 'License' },
  { value: 'iso', label: 'ISO Certification' },
  { value: 'other', label: 'Other' },
];

export default function AdminCertificates() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Certificate | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.from('certificates').select('*').order('sort_order').then(({ data }) => {
      if (data) setCerts(data as Certificate[]);
      setLoading(false);
    });
  }, []);

  const reload = () => {
    supabase.from('certificates').select('*').order('sort_order').then(({ data }) => {
      if (data) setCerts(data as Certificate[]);
    });
  };

  const handleSave = async (cert: Partial<Certificate>) => {
    setSaving(true);
    if (cert.id) {
      const { error } = await supabase.from('certificates').update({
        title: cert.title, type: cert.type, description: cert.description,
        file_url: cert.file_url, thumbnail_url: cert.thumbnail_url,
        issuing_authority: cert.issuing_authority, date_issued: cert.date_issued,
        is_active: cert.is_active, sort_order: cert.sort_order,
      }).eq('id', cert.id);
      if (!error) { setEditing(null); reload(); }
    } else {
      const { error } = await supabase.from('certificates').insert({
        title: cert.title || '', type: cert.type || 'other', description: cert.description || null,
        file_url: cert.file_url || null, thumbnail_url: cert.thumbnail_url || null,
        issuing_authority: cert.issuing_authority || null, date_issued: cert.date_issued || null,
        is_active: cert.is_active ?? true, sort_order: cert.sort_order ?? 0,
      });
      if (!error) { setCreating(false); reload(); }
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this certificate?')) return;
    const { error } = await supabase.from('certificates').delete().eq('id', id);
    if (!error) reload();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold text-ink-900">Certificates & Licenses</h1>
        <button onClick={() => setCreating(true)} className="btn-primary"><Plus size={16} className="inline mr-1" /> Add Certificate</button>
      </div>

      {creating && <CertEditor cert={null} onSave={handleSave} onCancel={() => setCreating(false)} saving={saving} />}

      <div className="grid sm:grid-cols-2 gap-4">
        {certs.map((cert) => (
          <div key={cert.id}>
            {editing?.id === cert.id ? (
              <CertEditor cert={cert} onSave={handleSave} onCancel={() => setEditing(null)} saving={saving} />
            ) : (
              <div className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-ink-900">{cert.title}</h3>
                    <span className="badge badge-gold mt-1">{certTypes.find((t) => t.value === cert.type)?.label || cert.type}</span>
                    {cert.issuing_authority && <p className="text-xs text-ink-400 mt-2">{cert.issuing_authority}</p>}
                    {cert.description && <p className="text-sm text-ink-500 mt-1">{cert.description}</p>}
                    {!cert.is_active && <span className="badge badge-ink mt-2">Hidden</span>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(cert)} className="text-ink-400 hover:text-gold-600"><Edit3 size={16} /></button>
                    <button onClick={() => handleDelete(cert.id)} className="text-ink-400 hover:text-red-600"><Trash2 size={16} /></button>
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

function CertEditor({ cert, onSave, onCancel, saving }: {
  cert: Certificate | null;
  onSave: (c: Partial<Certificate>) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState({
    title: cert?.title || '', type: cert?.type || 'other', description: cert?.description || '',
    file_url: cert?.file_url || '', thumbnail_url: cert?.thumbnail_url || '',
    issuing_authority: cert?.issuing_authority || '', date_issued: cert?.date_issued || '',
    is_active: cert?.is_active ?? true, sort_order: cert?.sort_order ?? 0,
  });

  return (
    <div className="card p-4 border-2 border-gold-200 mb-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-ink-900 text-sm">{cert ? 'Edit Certificate' : 'New Certificate'}</h3>
        <button onClick={onCancel} className="text-ink-400 hover:text-ink-900"><X size={18} /></button>
      </div>
      <div className="space-y-3">
        <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field text-sm" />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field text-sm">
          {certTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <textarea rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field text-sm resize-none" />
        <input type="text" placeholder="Issuing authority" value={form.issuing_authority} onChange={(e) => setForm({ ...form, issuing_authority: e.target.value })} className="input-field text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-ink-500">Date Issued</label>
            <input type="date" value={form.date_issued} onChange={(e) => setForm({ ...form, date_issued: e.target.value })} className="input-field text-sm" />
          </div>
          <div>
            <label className="text-xs text-ink-500">Sort Order</label>
            <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} className="input-field text-sm" />
          </div>
        </div>
        <ImageUpload value={form.file_url} onChange={(v) => setForm({ ...form, file_url: v })} label="Certificate File" accept="image/*,.pdf" />
        <ImageUpload value={form.thumbnail_url} onChange={(v) => setForm({ ...form, thumbnail_url: v })} label="Thumbnail Image (optional)" accept="image/*" />
        <div className="flex items-center gap-3">
          <label className="text-sm text-ink-600">Active:</label>
          <select value={form.is_active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })} className="input-field text-sm max-w-[100px]">
            <option value="true">Yes</option><option value="false">No</option>
          </select>
        </div>
        <button onClick={() => onSave({ ...form, id: cert?.id, date_issued: form.date_issued || null })} disabled={saving} className="btn-primary w-full text-sm">
          {saving ? 'Saving...' : 'Save'}{!saving && <Save size={14} className="inline ml-1" />}
        </button>
      </div>
    </div>
  );
}
