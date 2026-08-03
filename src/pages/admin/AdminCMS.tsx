import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { CmsPage, CmsSection } from '../../types';
import { Save, Plus, Trash2, Edit3, X, ChevronDown } from 'lucide-react';

export default function AdminCMS() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [selectedPage, setSelectedPage] = useState<CmsPage | null>(null);
  const [sections, setSections] = useState<CmsSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSection, setEditingSection] = useState<CmsSection | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from('cms_pages')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        if (data) setPages(data as CmsPage[]);
        setLoading(false);
      });
  }, []);

  const loadSections = (pageId: string) => {
    supabase
      .from('cms_sections')
      .select('*')
      .eq('page_id', pageId)
      .order('sort_order')
      .then(({ data }) => {
        if (data) setSections(data as CmsSection[]);
      });
  };

  const handleSelectPage = (page: CmsPage) => {
    setSelectedPage(page);
    setEditingSection(null);
    setCreating(false);
    loadSections(page.id);
  };

  const handleSaveSection = async (section: Partial<CmsSection>) => {
    setSaving(true);
    if (section.id) {
      const { error } = await supabase
        .from('cms_sections')
        .update({
          title: section.title,
          subtitle: section.subtitle,
          body: section.body,
          icon: section.icon,
          sort_order: section.sort_order,
          is_active: section.is_active,
          updated_at: new Date().toISOString(),
        })
        .eq('id', section.id);
      if (!error) {
        setEditingSection(null);
        if (selectedPage) loadSections(selectedPage.id);
      }
    } else if (selectedPage) {
      const { error } = await supabase
        .from('cms_sections')
        .insert({
          page_id: selectedPage.id,
          section_key: section.section_key || `section_${Date.now()}`,
          title: section.title || '',
          subtitle: section.subtitle || null,
          body: section.body || '',
          icon: section.icon || null,
          sort_order: section.sort_order || sections.length,
          is_active: section.is_active ?? true,
        });
      if (!error) {
        setCreating(false);
        loadSections(selectedPage.id);
      }
    }
    setSaving(false);
  };

  const handleDeleteSection = async (id: string) => {
    if (!confirm('Delete this section?')) return;
    const { error } = await supabase.from('cms_sections').delete().eq('id', id);
    if (!error && selectedPage) loadSections(selectedPage.id);
  };

  const handleTogglePublish = async (page: CmsPage) => {
    const newStatus = page.status === 'published' ? 'draft' : 'published';
    const { error } = await supabase.from('cms_pages').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', page.id);
    if (!error) {
      setPages((prev) => prev.map((p) => (p.id === page.id ? { ...p, status: newStatus } : p)));
      if (selectedPage?.id === page.id) setSelectedPage({ ...selectedPage, status: newStatus });
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-ink-900 mb-6">Content Management</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Page List */}
        <div className="lg:col-span-1">
          <div className="card p-4">
            <h2 className="font-semibold text-ink-900 mb-3 text-sm">Pages</h2>
            <div className="space-y-1">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => handleSelectPage(page)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedPage?.id === page.id ? 'bg-ink-900 text-white' : 'hover:bg-ink-50 text-ink-600'}`}
                >
                  <span className="block font-medium">{page.title}</span>
                  <span className={`text-xs ${selectedPage?.id === page.id ? 'text-ink-400' : 'text-ink-400'}`}>/{page.slug}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section Editor */}
        <div className="lg:col-span-2">
          {selectedPage ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink-900">{selectedPage.title}</h2>
                  <p className="text-sm text-ink-400">/{selectedPage.slug}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleTogglePublish(selectedPage)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium ${selectedPage.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-ink-100 text-ink-500'}`}
                  >
                    {selectedPage.status === 'published' ? 'Published' : 'Draft'}
                  </button>
                  <button onClick={() => setCreating(true)} className="btn-primary text-sm">
                    <Plus size={16} className="inline mr-1" /> Section
                  </button>
                </div>
              </div>

              {creating && (
                <SectionEditor
                  section={null}
                  onSave={handleSaveSection}
                  onCancel={() => setCreating(false)}
                  saving={saving}
                />
              )}

              <div className="space-y-3">
                {sections.map((section) => (
                  <div key={section.id}>
                    {editingSection?.id === section.id ? (
                      <SectionEditor
                        section={section}
                        onSave={handleSaveSection}
                        onCancel={() => setEditingSection(null)}
                        saving={saving}
                      />
                    ) : (
                      <div className="card p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-mono text-ink-400">{section.section_key}</span>
                              {!section.is_active && <span className="badge badge-ink">Hidden</span>}
                            </div>
                            <h3 className="font-semibold text-ink-900">{section.title || '(untitled)'}</h3>
                            {section.body && <p className="text-sm text-ink-500 mt-1 line-clamp-2">{section.body}</p>}
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button onClick={() => setEditingSection(section)} className="text-ink-400 hover:text-gold-600" aria-label="Edit">
                              <Edit3 size={16} />
                            </button>
                            <button onClick={() => handleDeleteSection(section.id)} className="text-ink-400 hover:text-red-600" aria-label="Delete">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {sections.length === 0 && !creating && (
                  <p className="text-center text-ink-400 py-8">No sections yet. Click "Section" to add content.</p>
                )}
              </div>
            </div>
          ) : (
            <div className="card p-8 text-center text-ink-400">
              Select a page to manage its content sections.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionEditor({ section, onSave, onCancel, saving }: {
  section: CmsSection | null;
  onSave: (s: Partial<CmsSection>) => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState({
    section_key: section?.section_key || '',
    title: section?.title || '',
    subtitle: section?.subtitle || '',
    body: section?.body || '',
    icon: section?.icon || '',
    sort_order: section?.sort_order ?? 0,
    is_active: section?.is_active ?? true,
  });

  return (
    <div className="card p-4 mb-3 border-2 border-gold-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-ink-900 text-sm">{section ? 'Edit Section' : 'New Section'}</h3>
        <button onClick={onCancel} className="text-ink-400 hover:text-ink-900"><X size={18} /></button>
      </div>
      <div className="space-y-3">
        {!section && (
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Section Key</label>
            <input type="text" value={form.section_key} onChange={(e) => setForm({ ...form, section_key: e.target.value })} className="input-field text-sm" placeholder="e.g. our_story" />
          </div>
        )}
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">Title</label>
          <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field text-sm" placeholder="Section title" />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-600 mb-1">Body</label>
          <textarea rows={5} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="input-field text-sm resize-none" placeholder="Section content..." />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Icon (optional)</label>
            <input type="text" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="input-field text-sm" placeholder="ShieldCheck" />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Sort Order</label>
            <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} className="input-field text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-600 mb-1">Visible</label>
            <select value={form.is_active ? 'true' : 'false'} onChange={(e) => setForm({ ...form, is_active: e.target.value === 'true' })} className="input-field text-sm">
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>
        </div>
        <button onClick={() => onSave({ ...form, id: section?.id })} disabled={saving} className="btn-primary w-full text-sm">
          {saving ? 'Saving...' : 'Save Section'}
          {!saving && <Save size={14} className="inline ml-1" />}
        </button>
      </div>
    </div>
  );
}
