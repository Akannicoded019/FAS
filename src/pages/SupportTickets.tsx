import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import type { SupportTicket } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { Plus, Ticket, Search } from 'lucide-react';

const statusColors: Record<string, string> = {
  open: 'badge-blue',
  pending: 'badge-gold',
  replied: 'badge-blue',
  escalated: 'badge-red',
  resolved: 'badge-green',
  closed: 'badge-ink',
};

export default function SupportTickets() {
  const { profile } = useAuth();
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!profile) return;
    supabase
      .from('support_tickets')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setTickets(data as SupportTicket[]);
        setLoading(false);
      });
  }, [profile]);

  const filtered = tickets.filter(
    (t) =>
      t.subject.toLowerCase().includes(search.toLowerCase()) ||
      t.ticket_number.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader title="Support Tickets" subtitle="Track and manage your support requests" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Customer Care', href: '/customer-care' }, { label: 'Support Tickets' }]} />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tickets..." className="input-field pl-12" />
          </div>
          <Link to="/support-tickets/new" className="btn-primary whitespace-nowrap">
            <Plus size={18} className="inline mr-1" /> New Ticket
          </Link>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Ticket}
            title="No support tickets"
            message="You haven't created any support tickets yet."
            action={<Link to="/support-tickets/new" className="btn-primary">Create a Ticket</Link>}
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((ticket) => (
              <Link
                key={ticket.id}
                to={`/support-tickets/${ticket.id}`}
                className="card p-4 hover:shadow-md transition-shadow block"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-ink-400">{ticket.ticket_number}</span>
                      <span className={`badge ${statusColors[ticket.status] || 'badge-ink'}`}>{ticket.status}</span>
                    </div>
                    <h3 className="font-semibold text-ink-900 truncate">{ticket.subject}</h3>
                    <p className="text-sm text-ink-500 mt-1 line-clamp-2">{ticket.description}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-ink-400">{new Date(ticket.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    <p className="text-xs text-ink-400 capitalize mt-1">{ticket.category}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
