import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useSettings } from '../../context/SettingsContext';
import type { SiteSettings } from '../../types';
import { Save, Upload } from 'lucide-react';

export default function AdminSettings() {
  const { settings, refresh } = useSettings();
  const [form, setForm] = useState<Partial<SiteSettings>>({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (settings) setForm(settings);
  }, [settings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess(false);

    const { error: updateError } = await supabase
      .from('site_settings')
      .update({
        business_name: form.business_name,
        business_description: form.business_description,
        founder: form.founder,
        ceo: form.ceo,
        contact_email: form.contact_email,
        contact_phone: form.contact_phone,
        whatsapp_number: form.whatsapp_number,
        address_line1: form.address_line1,
        address_line2: form.address_line2,
        address_city: form.address_city,
        address_state: form.address_state,
        address_postal_code: form.address_postal_code,
        address_country: form.address_country,
        map_embed_url: form.map_embed_url,
        business_hours: form.business_hours,
        instagram_url: form.instagram_url,
        twitter_url: form.twitter_url,
        facebook_url: form.facebook_url,
        linkedin_url: form.linkedin_url,
        tiktok_url: form.tiktok_url,
        youtube_url: form.youtube_url,
        newsletter_title: form.newsletter_title,
        newsletter_subtitle: form.newsletter_subtitle,
        footer_copyright: form.footer_copyright,
        logo_url: form.logo_url,
        logo_dark_url: form.logo_dark_url,
        logo_light_url: form.logo_light_url,
        favicon_url: form.favicon_url,
        updated_at: new Date().toISOString(),
      })
      .eq('id', form.id);

    if (updateError) {
      setError('Failed to save settings.');
    } else {
      setSuccess(true);
      refresh();
    }
    setSaving(false);
  };

  const update = (field: keyof SiteSettings, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  if (!settings) return <div className="text-center py-12 text-ink-400">Loading settings...</div>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-ink-900 mb-6">Site Settings</h1>

      {success && <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-4 text-sm">Settings saved successfully.</div>}
      {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4 text-sm">{error}</div>}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Logo Management */}
        <div className="card p-6">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-4">Brand Logos</h2>
          <p className="text-sm text-ink-500 mb-4">Upload logo URLs for different contexts. The logo updates automatically across the website.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <LogoInput label="Main Logo (Light bg)" value={form.logo_url || ''} onChange={(v) => update('logo_url', v)} />
            <LogoInput label="Dark Logo (Dark bg)" value={form.logo_dark_url || ''} onChange={(v) => update('logo_dark_url', v)} />
            <LogoInput label="Light Logo (Email/Login)" value={form.logo_light_url || ''} onChange={(v) => update('logo_light_url', v)} />
            <LogoInput label="Favicon" value={form.favicon_url || ''} onChange={(v) => update('favicon_url', v)} />
          </div>
        </div>

        {/* Company Info */}
        <div className="card p-6">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-4">Company Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Business Name</label>
              <input type="text" value={form.business_name || ''} onChange={(e) => update('business_name', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Founder</label>
              <input type="text" value={form.founder || ''} onChange={(e) => update('founder', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">CEO</label>
              <input type="text" value={form.ceo || ''} onChange={(e) => update('ceo', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Business Hours</label>
              <input type="text" value={form.business_hours || ''} onChange={(e) => update('business_hours', e.target.value)} className="input-field" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-ink-700 mb-1">Business Description</label>
            <textarea rows={3} value={form.business_description || ''} onChange={(e) => update('business_description', e.target.value)} className="input-field resize-none" />
          </div>
        </div>

        {/* Contact */}
        <div className="card p-6">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-4">Contact Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Contact Email</label>
              <input type="email" value={form.contact_email || ''} onChange={(e) => update('contact_email', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Contact Phone</label>
              <input type="tel" value={form.contact_phone || ''} onChange={(e) => update('contact_phone', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">WhatsApp Number</label>
              <input type="tel" value={form.whatsapp_number || ''} onChange={(e) => update('whatsapp_number', e.target.value)} className="input-field" />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="card p-6">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-4">Business Address</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Address Line 1</label>
              <input type="text" value={form.address_line1 || ''} onChange={(e) => update('address_line1', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Address Line 2</label>
              <input type="text" value={form.address_line2 || ''} onChange={(e) => update('address_line2', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">City</label>
              <input type="text" value={form.address_city || ''} onChange={(e) => update('address_city', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">State</label>
              <input type="text" value={form.address_state || ''} onChange={(e) => update('address_state', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Postal Code</label>
              <input type="text" value={form.address_postal_code || ''} onChange={(e) => update('address_postal_code', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Country</label>
              <input type="text" value={form.address_country || ''} onChange={(e) => update('address_country', e.target.value)} className="input-field" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-ink-700 mb-1">Google Maps Embed URL</label>
            <input type="url" value={form.map_embed_url || ''} onChange={(e) => update('map_embed_url', e.target.value)} className="input-field" />
          </div>
        </div>

        {/* Social Links */}
        <div className="card p-6">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-4">Social Media Links</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Instagram URL</label>
              <input type="url" value={form.instagram_url || ''} onChange={(e) => update('instagram_url', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Twitter/X URL</label>
              <input type="url" value={form.twitter_url || ''} onChange={(e) => update('twitter_url', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Facebook URL</label>
              <input type="url" value={form.facebook_url || ''} onChange={(e) => update('facebook_url', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">LinkedIn URL</label>
              <input type="url" value={form.linkedin_url || ''} onChange={(e) => update('linkedin_url', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">TikTok URL</label>
              <input type="url" value={form.tiktok_url || ''} onChange={(e) => update('tiktok_url', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">YouTube URL</label>
              <input type="url" value={form.youtube_url || ''} onChange={(e) => update('youtube_url', e.target.value)} className="input-field" />
            </div>
          </div>
        </div>

        {/* Newsletter + Footer */}
        <div className="card p-6">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-4">Newsletter & Footer</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Newsletter Title</label>
              <input type="text" value={form.newsletter_title || ''} onChange={(e) => update('newsletter_title', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Footer Copyright Text</label>
              <input type="text" value={form.footer_copyright || ''} onChange={(e) => update('footer_copyright', e.target.value)} className="input-field" />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-ink-700 mb-1">Newsletter Subtitle</label>
            <textarea rows={2} value={form.newsletter_subtitle || ''} onChange={(e) => update('newsletter_subtitle', e.target.value)} className="input-field resize-none" />
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? 'Saving...' : 'Save All Settings'}
          {!saving && <Save size={16} className="inline ml-2" />}
        </button>
      </form>
    </div>
  );
}

function LogoInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink-700 mb-1">{label}</label>
      <div className="flex gap-2">
        <input type="url" value={value} onChange={(e) => onChange(e.target.value)} className="input-field" placeholder="https://..." />
        {value && (
          <div className="w-10 h-10 rounded-lg bg-ink-50 border border-ink-100 flex-shrink-0 overflow-hidden">
            <img src={value} alt={label} className="w-full h-full object-contain" />
          </div>
        )}
      </div>
    </div>
  );
}
