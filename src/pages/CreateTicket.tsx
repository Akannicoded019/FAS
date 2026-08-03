import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { generateTicketNumber } from '../lib/format';
import PageHeader from '../components/PageHeader';
import { Send, AlertTriangle } from 'lucide-react';

const categories = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'delivery', label: 'Delivery Issue' },
  { value: 'payment', label: 'Payment Issue' },
  { value: 'product', label: 'Product Complaint' },
  { value: 'refund', label: 'Refund Request' },
  { value: 'report', label: 'Report an Issue' },
  { value: 'return', label: 'Return Request' },
  { value: 'other', label: 'Other' },
];

const priorities = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' },
];

export default function CreateTicket() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    subject: '',
    category: searchParams.get('category') || 'general',
    priority: 'normal',
    description: '',
    order_number: '',
    product_name: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    if (!profile) {
      setError('You must be logged in to create a ticket.');
      setSubmitting(false);
      return;
    }

    const ticketNumber = generateTicketNumber();
    const { data, error: insertError } = await supabase
      .from('support_tickets')
      .insert({
        user_id: profile.id,
        ticket_number: ticketNumber,
        subject: formData.subject,
        category: formData.category,
        priority: formData.priority,
        description: formData.description,
        order_number: formData.order_number || null,
        product_name: formData.product_name || null,
      })
      .select()
      .single();

    if (insertError) {
      setError('Failed to create ticket. Please try again.');
      setSubmitting(false);
      return;
    }

    navigate(`/support-tickets/${data.id}`);
  };

  return (
    <>
      <PageHeader title="Create Support Ticket" subtitle="Tell us how we can help" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Support Tickets', href: '/support-tickets' }, { label: 'New Ticket' }]} />

      <div className="max-w-2xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="card p-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4 text-sm flex items-center gap-2">
              <AlertTriangle size={18} /> {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Subject</label>
              <input type="text" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="input-field" placeholder="Brief summary of your issue" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1">Category</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="input-field">
                  {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1">Priority</label>
                <select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} className="input-field">
                  {priorities.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1">Order Number (optional)</label>
                <input type="text" value={formData.order_number} onChange={(e) => setFormData({ ...formData, order_number: e.target.value })} className="input-field" placeholder="FA123456" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1">Product Name (optional)</label>
                <input type="text" value={formData.product_name} onChange={(e) => setFormData({ ...formData, product_name: e.target.value })} className="input-field" placeholder="Product name" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 mb-1">Description</label>
              <textarea required rows={6} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field resize-none" placeholder="Describe your issue in detail..." />
            </div>
            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? 'Creating...' : 'Create Ticket'}
              {!submitting && <Send size={16} className="inline ml-2" />}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
