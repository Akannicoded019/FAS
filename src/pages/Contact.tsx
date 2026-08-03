import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useSettings } from '../context/SettingsContext';
import type { ContactMessage } from '../types';
import PageHeader from '../components/PageHeader';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';

export default function Contact() {
  const { settings } = useSettings();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess(false);

    const { error: insertError } = await supabase
      .from('contact_messages')
      .insert({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        subject: formData.subject,
        message: formData.message,
      });

    if (insertError) {
      setError('Something went wrong. Please try again or email us directly.');
      setSubmitting(false);
      return;
    }

    setSuccess(true);
    setFormData({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
    setSubmitting(false);
  };

  const fullAddress = [
    settings?.address_line1,
    settings?.address_line2,
    settings?.address_city,
    settings?.address_state,
    settings?.address_postal_code,
    settings?.address_country,
  ].filter(Boolean).join(', ');

  const whatsappLink = settings?.whatsapp_number
    ? `https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}`
    : '#';

  return (
    <>
      <PageHeader title="Contact Us" subtitle="We're here to help — reach out any time" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-3">
              <MapPin size={20} className="text-gold-500" />
            </div>
            <h3 className="font-semibold text-ink-900 text-sm">Visit Us</h3>
            <p className="text-xs text-ink-500 mt-1 leading-relaxed">{fullAddress}</p>
          </div>
          <div className="card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-3">
              <Mail size={20} className="text-gold-500" />
            </div>
            <h3 className="font-semibold text-ink-900 text-sm">Email Us</h3>
            <a href={`mailto:${settings?.contact_email || 'favenue37@gmail.com'}`} className="text-xs text-gold-600 hover:text-gold-700 mt-1 block">
              {settings?.contact_email || 'favenue37@gmail.com'}
            </a>
          </div>
          <div className="card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-3">
              <Clock size={20} className="text-gold-500" />
            </div>
            <h3 className="font-semibold text-ink-900 text-sm">Business Hours</h3>
            <p className="text-xs text-ink-500 mt-1">{settings?.business_hours || 'Open 24 Hours'}</p>
          </div>
          <div className="card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
              <MessageCircle size={20} className="text-green-600" />
            </div>
            <h3 className="font-semibold text-ink-900 text-sm">WhatsApp</h3>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-xs text-green-600 hover:text-green-700 mt-1 block">
              Chat with us
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="card p-6">
            <h2 className="font-serif text-2xl font-bold text-ink-900 mb-4">Send Us a Message</h2>
            {success && (
              <div className="bg-green-50 text-green-700 p-4 rounded-lg mb-4 text-sm">
                Thank you for reaching out! We'll get back to you within 24 hours.
              </div>
            )}
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Phone (optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input-field"
                    placeholder="+234 800 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="input-field"
                  >
                    <option>General Enquiry</option>
                    <option>Order Issue</option>
                    <option>Product Complaint</option>
                    <option>Delivery Issue</option>
                    <option>Payment Issue</option>
                    <option>Return / Refund</option>
                    <option>Business Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-field resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? 'Sending...' : 'Send Message'}
                {!submitting && <Send size={16} className="inline ml-2" />}
              </button>
            </form>
          </div>

          {/* Map + Social */}
          <div className="space-y-6">
            <div className="card overflow-hidden">
              {settings?.map_embed_url ? (
                <iframe
                  src={settings.map_embed_url}
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Fashion Avenue Style Location"
                />
              ) : (
                <div className="h-80 flex items-center justify-center text-ink-400 text-sm">
                  <MapPin size={32} className="mr-2" /> Map loading...
                </div>
              )}
            </div>

            <div className="card p-6">
              <h3 className="font-serif text-lg font-bold text-ink-900 mb-3">Connect With Us</h3>
              <div className="flex gap-3">
                {settings?.instagram_url && (
                  <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-ink-50 flex items-center justify-center text-ink-600 hover:bg-gold-50 hover:text-gold-500 transition-colors" aria-label="Instagram">
                    <Instagram size={20} />
                  </a>
                )}
                {settings?.twitter_url && (
                  <a href={settings.twitter_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-ink-50 flex items-center justify-center text-ink-600 hover:bg-gold-50 hover:text-gold-500 transition-colors" aria-label="Twitter">
                    <Twitter size={20} />
                  </a>
                )}
                {settings?.facebook_url && (
                  <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-ink-50 flex items-center justify-center text-ink-600 hover:bg-gold-50 hover:text-gold-500 transition-colors" aria-label="Facebook">
                    <Facebook size={20} />
                  </a>
                )}
                {settings?.linkedin_url && (
                  <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-ink-50 flex items-center justify-center text-ink-600 hover:bg-gold-50 hover:text-gold-500 transition-colors" aria-label="LinkedIn">
                    <Linkedin size={20} />
                  </a>
                )}
              </div>
              <div className="mt-4 pt-4 border-t border-ink-100 flex flex-wrap gap-3">
                <Link to="/customer-care" className="text-sm text-gold-600 hover:text-gold-700 font-medium">Customer Care</Link>
                <span className="text-ink-300">|</span>
                <Link to="/faq" className="text-sm text-gold-600 hover:text-gold-700 font-medium">FAQ</Link>
                <span className="text-ink-300">|</span>
                <Link to="/store-locator" className="text-sm text-gold-600 hover:text-gold-700 font-medium">Store Locator</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
