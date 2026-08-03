import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { CareerPosting, CareerApplication } from '../../types';
import { Plus, Edit3, Trash2, Save, X, Mail, Phone } from 'lucide-react';

export default function AdminCareers() {
  const [postings, setPostings] = useState<CareerPosting[]>([]);
  const [applications, setApplications] = useState<CareerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<CareerPosting | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<'postings' | 'applications'>('postings');

  useEffect(() => {
    Promise.all([
      supabase.from('career_postings').select('*').order('created_at', { ascending: false }),
      supabase.from('career_applications').select('*').order('created_at', { ascending: false }),
    ]).then(([postRes, appRes]) => {
      if (postRes.data) setPostings(postRes.data as CareerPosting[]);
      if (appRes.data) setApplications(appRes.data as CareerApplication[]);
      setLoading(false);
    });
  }, []);

  const reloadPostings = () => {
    supabase.from('career_postings').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      if (data) setPostings(data as CareerPosting[]);
    });
  };

  const handleSave = async (posting: Partial<CareerPosting>) => {
    setSaving(true);
    if (posting.id) {
      const { error } = await supabase.from('career_postings').update({
        title: posting.title, department: posting.department, location: posting.location,
        type: posting.type, description: posting.description, requirements: posting.requirements,
        benefits: posting.benefits, salary_range: posting.salary_range, is_active: posting.is_active,
        updated_at: new Date().toISOString(),
      }).eq('id', posting.id);
      if (!error) { setEditing(null); reloadPostings(); }
    } else {
      const { error } = await supabase.from('career_postings').insert({
        title: posting.title || '', department: posting.department || null, location: posting.location || null,
        type: posting.type || 'full-time', description: posting.description || null, requirements: posting.requirements || null,
        benefits: posting.benefits || null, salary_range: posting.salary_range || null, is_active: posting.is_active ?? true,
      });
      if (!error) { setCreating(false); reloadPostings(); }
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this job posting?')) return;
    const { error } = await supabase.from('career_postings').delete().eq('id', id);
    if (!error) reloadPostings();
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold text-ink-900">Careers</h1>
        {tab === 'postings' && <button onClick={() => setCreating(true)} className="btn-primary"><Plus size={16} className="inline mr-1" /> Add Position</button>}
      </div>

      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab('postings')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'postings' ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600'}`}>
          Postings ({postings.length})
        </button>
        <button onClick={() => setTab('applications')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'applications' ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600'}`}>
          Applications ({applications.length})
        </button>
      </div>

      {tab === 'postings' && (
        <>
          {creating && <PostingEditor posting={null} onSave={handleSave} onCancel={() => setCreating(false)} saving={saving} />}
          <div className="space-y-3">
            {postings.map((posting) => (
              <div key={posting.id}>
                {editing?.id === posting.id ? (
                  <PostingEditor posting={posting} onSave={handleSave} onCancel={() => setEditing(null)} saving={saving} />
                ) : (
                  <div className="card p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-ink-900">{posting.title}</h3>
                        <div className="flex flex-wrap gap-2 mt-1 text-xs text-ink-400">
                          {posting.department && <span>{posting.department}</span>}
                          {posting.location && <span>{posting.location}</span>}
                          <span className="badge badge-gold">{posting.type}</span>
                          {!posting.is_active && <span className="badge badge-ink">Hidden</span>}
                        </div>
                        {posting.description && <p className="text-sm text-ink-500 mt-2 line-clamp-2">{posting.description}</p>}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditing(posting)} className="text-ink-400 hover:text-gold-600"><Edit3 size={16} /></button>
                        <button onClick={() => handleDelete(posting.id)} className="text-ink-400 hover:text-red-600"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'applications' && (
        <div className="space-y-3">
          {applications.length === 0 ? (
            <p className="text-center text-ink-400 py-8">No applications yet.</p>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-ink-900">{app.full_name}</h3>
                    <div className="flex gap-3 mt-1 text-xs text-ink-400">
                      <a href={`mailto:${app.email}`} className="flex items-center gap-1 hover:text-gold-600"><Mail size={12} /> {app.email}</a>
                      {app.phone && <span className="flex items-center gap-1"><Phone size={12} /> {app.phone}</span>}
                    </div>
                    {app.cover_letter && <p className="text-sm text-ink-500 mt-2 line-clamp-3">{app.cover_letter}</p>}
                    {app.portfolio_url && <a href={app.portfolio_url} target="_blank" rel="noopener noreferrer" className="text-xs text-gold-600 hover:text-gold-700 mt-1 inline-block">View Portfolio</a>}
                  </div>
                  <div className="text-right">
                    <span className={`badge ${app.status === 'submitted' ? 'badge-blue' : 'badge-green'}`}>{app.status}</span>
                    <p className="text-xs text-ink-400 mt-2">{new Date(app.created_at).toLocaleDateString('en-US')}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function PostingEditor({ posting, onSave, onCancel, saving }: {
  posting: CareerPosting | null;
  onSave: (p: Partial<CareerPosting>) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState({
    title: posting?.title || '', department: posting?.department || '', location: posting?.location || '',
    type: posting?.type || 'full-time', description: posting?.description || '',
    requirements: posting?.requirements || '', benefits: posting?.benefits || '',
    salary_range: posting?.salary_range || '', is_active: posting?.is_active ?? true,
  });

  return (
    <div className="card p-4 border-2 border-gold-200 mb-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-ink-900 text-sm">{posting ? 'Edit Position' : 'New Position'}</h3>
        <button onClick={onCancel} className="text-ink-400 hover:text-ink-900"><X size={18} /></button>
      </div>
      <div className="space-y-3">
        <input type="text" placeholder="Job title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field text-sm" />
        <div className="grid grid-cols-3 gap-3">
          <input type="text" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="input-field text-sm" />
          <input type="text" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input-field text-sm" />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="input-field text-sm">
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </div>
        <textarea rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field text-sm resize-none" />
        <textarea rows={3} placeholder="Requirements" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} className="input-field text-sm resize-none" />
        <textarea rows={2} placeholder="Benefits" value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} className="input-field text-sm resize-none" />
        <input type="text" placeholder="Salary range (optional)" value={form.salary_range} onChange={(e) => setForm({ ...form, salary_range: e.target.value })} className="input-field text-sm" />
        <div className="flex items-center gap-3">
          <label className="text-sm text-ink-600">Active:</label>
          <select value={form.is_active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })} className="input-field text-sm max-w-[100px]">
            <option value="true">Yes</option><option value="false">No</option>
          </select>
        </div>
        <button onClick={() => onSave({ ...form, id: posting?.id, department: form.department || null, location: form.location || null })} disabled={saving} className="btn-primary w-full text-sm">
          {saving ? 'Saving...' : 'Save'}{!saving && <Save size={14} className="inline ml-1" />}
        </button>
      </div>
    </div>
  );
}
