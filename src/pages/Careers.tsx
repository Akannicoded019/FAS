import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { CareerPosting } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import { MapPin, Briefcase, CheckCircle, X, Upload, Send } from 'lucide-react';

export default function Careers() {
  const [postings, setPostings] = useState<CareerPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<CareerPosting | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '', cover_letter: '', portfolio_url: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    supabase
      .from('career_postings')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setPostings(data as CareerPosting[]);
        setLoading(false);
      });
  }, []);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess(false);

    const { error: insertError } = await supabase.from('career_applications').insert({
      posting_id: selectedJob?.id || null,
      full_name: formData.full_name,
      email: formData.email,
      phone: formData.phone || null,
      cover_letter: formData.cover_letter || null,
      portfolio_url: formData.portfolio_url || null,
    });

    if (insertError) {
      setError('Something went wrong. Please try again.');
      setSubmitting(false);
      return;
    }

    setSuccess(true);
    setFormData({ full_name: '', email: '', phone: '', cover_letter: '', portfolio_url: '' });
    setSubmitting(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title="Careers"
        subtitle="Join the Fashion Avenue Style team"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {/* Company Culture */}
        <div className="bg-ink-950 rounded-xl p-6 sm:p-8 text-white text-center mb-8">
          <h2 className="font-serif text-xl sm:text-2xl font-bold mb-3">Why Work With Us?</h2>
          <div className="grid sm:grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <Briefcase size={24} className="text-gold-400 mx-auto mb-2" />
              <p className="text-sm text-ink-300">Career Growth</p>
            </div>
            <div className="text-center">
              <CheckCircle size={24} className="text-gold-400 mx-auto mb-2" />
              <p className="text-sm text-ink-300">Health Benefits</p>
            </div>
            <div className="text-center">
              <MapPin size={24} className="text-gold-400 mx-auto mb-2" />
              <p className="text-sm text-ink-300">Staff Discount</p>
            </div>
          </div>
        </div>

        {/* Open Positions */}
        <h2 className="font-serif text-2xl font-bold text-ink-900 mb-4">Open Positions</h2>
        {postings.length === 0 ? (
          <p className="text-center text-ink-500 py-8">No open positions at this time. Check back soon.</p>
        ) : (
          <div className="space-y-4">
            {postings.map((job) => (
              <div key={job.id} className="card p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink-900">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-ink-400">
                      {job.department && <span>{job.department}</span>}
                      {job.location && <span className="flex items-center gap-1"><MapPin size={12} /> {job.location}</span>}
                      <span className="badge badge-gold">{job.type}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedJob(job); setShowApplyForm(true); setSuccess(false); setError(''); }}
                    className="btn-primary text-sm whitespace-nowrap"
                  >
                    Apply Now
                  </button>
                </div>
                {job.description && <p className="text-sm text-ink-600 mt-3 leading-relaxed">{job.description}</p>}
                {job.requirements && (
                  <div className="mt-3">
                    <p className="text-xs font-semibold text-ink-700 mb-1">Requirements:</p>
                    <p className="text-sm text-ink-500 whitespace-pre-line">{job.requirements}</p>
                  </div>
                )}
                {job.benefits && (
                  <div className="mt-3">
                    <p className="text-xs font-semibold text-ink-700 mb-1">Benefits:</p>
                    <p className="text-sm text-ink-500 whitespace-pre-line">{job.benefits}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Apply Modal */}
      {showApplyForm && (
        <div className="fixed inset-0 z-50 bg-ink-950/60 flex items-center justify-center p-4" onClick={() => setShowApplyForm(false)}>
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-bold text-ink-900">
                Apply: {selectedJob?.title || 'General Application'}
              </h3>
              <button onClick={() => setShowApplyForm(false)} className="text-ink-400 hover:text-ink-900">
                <X size={22} />
              </button>
            </div>

            {success ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
                <p className="text-ink-900 font-semibold">Application submitted successfully!</p>
                <p className="text-sm text-ink-500 mt-1">We'll be in touch if your profile matches.</p>
                <button onClick={() => { setShowApplyForm(false); setSuccess(false); }} className="btn-primary mt-4">Close</button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>}
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Full Name</label>
                  <input type="text" required value={formData.full_name} onChange={(e) => setFormData({ ...formData, full_name: e.target.value })} className="input-field" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-ink-700 mb-1">Email</label>
                    <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink-700 mb-1">Phone</label>
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Portfolio URL (optional)</label>
                  <input type="url" value={formData.portfolio_url} onChange={(e) => setFormData({ ...formData, portfolio_url: e.target.value })} className="input-field" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1">Cover Letter</label>
                  <textarea required rows={5} value={formData.cover_letter} onChange={(e) => setFormData({ ...formData, cover_letter: e.target.value })} className="input-field resize-none" placeholder="Tell us about yourself and why you're a great fit..." />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  {submitting ? 'Submitting...' : 'Submit Application'}
                  {!submitting && <Send size={16} className="inline ml-2" />}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
