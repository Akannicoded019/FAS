import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import type { SupportTicket, TicketReply } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import { Send, ArrowLeft, User, Headphones } from 'lucide-react';

const statusColors: Record<string, string> = {
  open: 'badge-blue',
  pending: 'badge-gold',
  replied: 'badge-blue',
  escalated: 'badge-red',
  resolved: 'badge-green',
  closed: 'badge-ink',
};

export default function SupportTicketDetail() {
  const { id } = useParams<{ id: string }>();
  const { profile } = useAuth();
  const [ticket, setTicket] = useState<SupportTicket | null>(null);
  const [replies, setReplies] = useState<TicketReply[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      supabase.from('support_tickets').select('*').eq('id', id).maybeSingle(),
      supabase.from('ticket_replies').select('*, profiles(full_name)').eq('ticket_id', id).order('created_at'),
    ]).then(([ticketRes, repliesRes]) => {
      if (ticketRes.data) setTicket(ticketRes.data as SupportTicket);
      if (repliesRes.data) setReplies(repliesRes.data as TicketReply[]);
      setLoading(false);
    });
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [replies]);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !id || !profile) return;
    setSubmitting(true);

    const { data } = await supabase
      .from('ticket_replies')
      .insert({
        ticket_id: id,
        user_id: profile.id,
        message: replyText.trim(),
        is_staff_reply: profile.role === 'admin',
      })
      .select('*, profiles(full_name)')
      .single();

    if (data) {
      setReplies((prev) => [...prev, data as TicketReply]);
      setReplyText('');
    }
    setSubmitting(false);
  };

  if (loading) return <LoadingSpinner />;
  if (!ticket) return <div className="max-w-4xl mx-auto px-4 py-12 text-center text-ink-500">Ticket not found.</div>;

  const isAdmin = profile?.role === 'admin';

  return (
    <>
      <PageHeader title={ticket.subject} subtitle={`Ticket ${ticket.ticket_number}`} breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Support Tickets', href: '/support-tickets' }, { label: ticket.ticket_number }]} />

      <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <Link to="/support-tickets" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-ink-900 mb-4">
          <ArrowLeft size={16} /> Back to Tickets
        </Link>

        {/* Ticket Info */}
        <div className="card p-5 mb-6">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className={`badge ${statusColors[ticket.status] || 'badge-ink'}`}>{ticket.status}</span>
            <span className="badge badge-gold capitalize">{ticket.priority} priority</span>
            <span className="badge badge-ink capitalize">{ticket.category}</span>
          </div>
          <p className="text-sm text-ink-600 whitespace-pre-line">{ticket.description}</p>
          {(ticket.order_number || ticket.product_name) && (
            <div className="mt-3 pt-3 border-t border-ink-100 text-xs text-ink-400">
              {ticket.order_number && <p>Order: {ticket.order_number}</p>}
              {ticket.product_name && <p>Product: {ticket.product_name}</p>}
            </div>
          )}
        </div>

        {/* Admin Status Controls */}
        {isAdmin && (
          <div className="card p-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-sm font-medium text-ink-700">Update Status:</label>
              <select
                value={ticket.status}
                onChange={async (e) => {
                  const { error } = await supabase.from('support_tickets').update({ status: e.target.value, updated_at: new Date().toISOString() }).eq('id', ticket.id);
                  if (!error) setTicket({ ...ticket, status: e.target.value });
                }}
                className="input-field max-w-[200px]"
              >
                {['open', 'pending', 'replied', 'escalated', 'resolved', 'closed'].map((s) => (
                  <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Replies */}
        <div className="space-y-3 mb-6">
          {replies.map((reply) => (
            <div key={reply.id} className={`flex ${reply.is_staff_reply ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[80%] ${reply.is_staff_reply ? '' : 'text-right'}`}>
                <div className="flex items-center gap-2 mb-1">
                  {reply.is_staff_reply ? (
                    <Headphones size={14} className="text-gold-500" />
                  ) : (
                    <User size={14} className="text-ink-400" />
                  )}
                  <span className="text-xs font-medium text-ink-700">
                    {reply.is_staff_reply ? 'Support Team' : reply.profiles?.full_name || 'You'}
                  </span>
                  <span className="text-xs text-ink-400">
                    {new Date(reply.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div
                  className={`px-4 py-3 rounded-2xl text-sm whitespace-pre-line ${
                    reply.is_staff_reply
                      ? 'bg-white border border-ink-100 text-ink-900 rounded-bl-sm'
                      : 'bg-ink-900 text-white rounded-br-sm'
                  }`}
                >
                  {reply.message}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Reply Form */}
        {ticket.status !== 'closed' && (
          <form onSubmit={handleReply} className="card p-4">
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={3}
              placeholder="Type your reply..."
              className="input-field resize-none mb-3"
            />
            <button type="submit" disabled={submitting || !replyText.trim()} className="btn-primary w-full">
              {submitting ? 'Sending...' : 'Send Reply'}
              {!submitting && <Send size={16} className="inline ml-2" />}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
