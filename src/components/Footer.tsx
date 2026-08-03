import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin, Linkedin, Clock, CreditCard, Shield } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const { settings } = useSettings();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setError('');
    const { error: insertError } = await supabase.from('newsletter').insert({ email });
    if (insertError) {
      if (insertError.code === '23505') {
        setError('You are already subscribed.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } else {
      setSubscribed(true);
      setEmail('');
    }
  };

  const socialLinks = [
    { url: settings?.instagram_url, icon: Instagram, label: 'Instagram' },
    { url: settings?.twitter_url, icon: Twitter, label: 'Twitter' },
    { url: settings?.facebook_url, icon: Facebook, label: 'Facebook' },
    { url: settings?.linkedin_url, icon: Linkedin, label: 'LinkedIn' },
  ].filter((s) => s.url);

  return (
    <footer className="bg-ink-950 text-ink-300 mt-12 sm:mt-16 lg:mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-serif text-lg sm:text-xl text-white mb-3 sm:mb-4">
              {settings?.business_name ? (
                <>{settings.business_name.split(' ')[0]}<span className="text-gold-400">{settings.business_name.split(' ').slice(1).join(' ')}</span></>
              ) : (
                <>Fashion<span className="text-gold-400">Avenue</span></>
              )}
            </h3>
            <p className="text-sm text-ink-400 leading-relaxed mb-4">
              {settings?.business_description || 'Premium fashion curated for the discerning. Timeless style, quality craftsmanship, delivered to your door.'}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a key={social.label} href={social.url!} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-gold-400 transition-colors" aria-label={social.label}>
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-medium mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/brand-story" className="hover:text-gold-400 transition-colors">Brand Story</Link></li>
              <li><Link to="/founder-ceo" className="hover:text-gold-400 transition-colors">Founder / CEO</Link></li>
              <li><Link to="/careers" className="hover:text-gold-400 transition-colors">Careers</Link></li>
              <li><Link to="/media" className="hover:text-gold-400 transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-medium mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/customer-care" className="hover:text-gold-400 transition-colors">Customer Care</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-gold-400 transition-colors">FAQs</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-gold-400 transition-colors">Shipping Policy</Link></li>
              <li><Link to="/return-policy" className="hover:text-gold-400 transition-colors">Return Policy</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-medium mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-gold-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-gold-400 transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-gold-400 transition-colors">Cookie Policy</Link></li>
              <li><Link to="/authenticity" className="hover:text-gold-400 transition-colors">Authenticity Guarantee</Link></li>
              <li><Link to="/certificates" className="hover:text-gold-400 transition-colors">Certificates</Link></li>
            </ul>
          </div>

          {/* Newsletter + Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-white font-medium mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-sm text-ink-400 mb-3">{settings?.newsletter_subtitle || 'Subscribe for exclusive offers and updates.'}</p>
            {subscribed ? (
              <p className="text-sm text-gold-400">Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-ink-800 text-white text-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-400 min-w-0"
                />
                <button type="submit" className="px-4 py-2 bg-gold-400 text-ink-900 text-sm font-medium rounded-lg hover:bg-gold-500 transition-colors whitespace-nowrap">
                  Join
                </button>
              </form>
            )}
            {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
            <div className="mt-4 space-y-1.5 text-sm">
              {settings?.contact_email && (
                <p className="flex items-center gap-2 text-ink-400"><Mail size={14} className="flex-shrink-0" /> {settings.contact_email}</p>
              )}
              {settings?.contact_phone && (
                <p className="flex items-center gap-2 text-ink-400"><Phone size={14} className="flex-shrink-0" /> {settings.contact_phone}</p>
              )}
              <p className="flex items-center gap-2 text-ink-400">
                <MapPin size={14} className="flex-shrink-0" />
                {settings?.address_city ? `${settings.address_city}, ${settings.address_country}` : 'Lagos, Nigeria'}
              </p>
              <p className="flex items-center gap-2 text-ink-400"><Clock size={14} className="flex-shrink-0" /> {settings?.business_hours || 'Open 24 Hours'}</p>
            </div>
          </div>
        </div>

        {/* Quick Links + Payment */}
        <div className="border-t border-ink-800 mt-8 sm:mt-10 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 text-xs text-ink-500">
              <Link to="/shop" className="hover:text-gold-400 transition-colors">Shop</Link>
              <Link to="/shop?filter=new" className="hover:text-gold-400 transition-colors">New Arrivals</Link>
              <Link to="/shop?filter=sale" className="hover:text-gold-400 transition-colors">Best Sellers</Link>
              <Link to="/store-locator" className="hover:text-gold-400 transition-colors">Store Locator</Link>
              <Link to="/size-guide" className="hover:text-gold-400 transition-colors">Size Guide</Link>
            </div>
            <div className="flex items-center gap-3 text-ink-500">
              <Shield size={16} />
              <CreditCard size={16} />
              <span className="text-xs">Secure Payments</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-ink-800 mt-6 pt-6 text-center text-xs sm:text-sm text-ink-500">
          <p>&copy; {new Date().getFullYear()} {settings?.business_name || 'Fashion Avenue Style'}. {settings?.footer_copyright || 'All rights reserved.'}</p>
        </div>
      </div>
    </footer>
  );
}
