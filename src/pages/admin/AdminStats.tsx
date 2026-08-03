import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { CompanyStat, TrustBadge } from '../../types';
import { Save, Plus, Trash2 } from 'lucide-react';

export default function AdminStats() {
  const [stats, setStats] = useState<CompanyStat[]>([]);
  const [badges, setBadges] = useState<TrustBadge[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingStat, setSavingStat] = useState<string | null>(null);
  const [tab, setTab] = useState<'stats' | 'badges'>('stats');

  useEffect(() => {
    Promise.all([
      supabase.from('company_stats').select('*').order('sort_order'),
      supabase.from('trust_badges').select('*').order('sort_order'),
    ]).then(([statRes, badgeRes]) => {
      if (statRes.data) setStats(statRes.data as CompanyStat[]);
      if (badgeRes.data) setBadges(badgeRes.data as TrustBadge[]);
      setLoading(false);
    });
  }, []);

  const handleStatSave = async (stat: CompanyStat) => {
    setSavingStat(stat.id);
    const { error } = await supabase.from('company_stats').update({
      label: stat.label, value: stat.value, suffix: stat.suffix, icon: stat.icon,
      is_active: stat.is_active, sort_order: stat.sort_order, updated_at: new Date().toISOString(),
    }).eq('id', stat.id);
    if (!error) setSavingStat(null);
  };

  const handleBadgeSave = async (badge: TrustBadge) => {
    const { error } = await supabase.from('trust_badges').update({
      title: badge.title, description: badge.description, icon: badge.icon,
      is_active: badge.is_active, sort_order: badge.sort_order,
    }).eq('id', badge.id);
    if (!error) {
      supabase.from('trust_badges').select('*').order('sort_order').then(({ data }) => {
        if (data) setBadges(data as TrustBadge[]);
      });
    }
  };

  const handleBadgeDelete = async (id: string) => {
    if (!confirm('Delete this badge?')) return;
    const { error } = await supabase.from('trust_badges').delete().eq('id', id);
    if (!error) setBadges((prev) => prev.filter((b) => b.id !== id));
  };

  const handleBadgeAdd = async () => {
    const { data, error } = await supabase.from('trust_badges').insert({
      title: 'New Badge', icon: 'ShieldCheck', sort_order: badges.length, is_active: true,
    }).select().single();
    if (!error && data) setBadges((prev) => [...prev, data as TrustBadge]);
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-ink-900 mb-6">Statistics & Trust Badges</h1>

      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab('stats')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'stats' ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600'}`}>Company Stats</button>
        <button onClick={() => setTab('badges')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'badges' ? 'bg-ink-900 text-white' : 'bg-ink-100 text-ink-600'}`}>Trust Badges</button>
      </div>

      {tab === 'stats' && (
        <div className="space-y-3">
          {stats.map((stat) => (
            <div key={stat.id} className="card p-4">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
                <div>
                  <label className="text-xs text-ink-500 block mb-1">Label</label>
                  <input type="text" value={stat.label} onChange={(e) => setStats((prev) => prev.map((s) => s.id === stat.id ? { ...s, label: e.target.value } : s))} className="input-field text-sm" />
                </div>
                <div>
                  <label className="text-xs text-ink-500 block mb-1">Value</label>
                  <input type="number" value={stat.value} onChange={(e) => setStats((prev) => prev.map((s) => s.id === stat.id ? { ...s, value: parseFloat(e.target.value) || 0 } : s))} className="input-field text-sm" />
                </div>
                <div>
                  <label className="text-xs text-ink-500 block mb-1">Suffix</label>
                  <input type="text" value={stat.suffix || ''} onChange={(e) => setStats((prev) => prev.map((s) => s.id === stat.id ? { ...s, suffix: e.target.value } : s))} className="input-field text-sm" />
                </div>
                <div>
                  <label className="text-xs text-ink-500 block mb-1">Icon</label>
                  <input type="text" value={stat.icon || ''} onChange={(e) => setStats((prev) => prev.map((s) => s.id === stat.id ? { ...s, icon: e.target.value } : s))} className="input-field text-sm" />
                </div>
                <button onClick={() => handleStatSave(stat)} disabled={savingStat === stat.id} className="btn-primary text-sm">
                  {savingStat === stat.id ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'badges' && (
        <>
          <button onClick={handleBadgeAdd} className="btn-primary mb-4"><Plus size={16} className="inline mr-1" /> Add Badge</button>
          <div className="space-y-3">
            {badges.map((badge) => (
              <div key={badge.id} className="card p-4">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
                  <div>
                    <label className="text-xs text-ink-500 block mb-1">Title</label>
                    <input type="text" value={badge.title} onChange={(e) => setBadges((prev) => prev.map((b) => b.id === badge.id ? { ...b, title: e.target.value } : b))} className="input-field text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-ink-500 block mb-1">Icon</label>
                    <input type="text" value={badge.icon} onChange={(e) => setBadges((prev) => prev.map((b) => b.id === badge.id ? { ...b, icon: e.target.value } : b))} className="input-field text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-ink-500 block mb-1">Description</label>
                    <input type="text" value={badge.description || ''} onChange={(e) => setBadges((prev) => prev.map((b) => b.id === badge.id ? { ...b, description: e.target.value } : b))} className="input-field text-sm" />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleBadgeSave(badge)} className="btn-primary text-sm flex-1"><Save size={14} /></button>
                    <button onClick={() => handleBadgeDelete(badge.id)} className="btn-danger text-sm px-3"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
