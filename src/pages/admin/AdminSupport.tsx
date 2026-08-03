import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { SupportTicket } from '../../types';
import { Search, Ticket, MessageSquare } from 'lucide-react';

const statusColors: Record<string, string> = {
  open: 'badge-blue',
  pending: 'badge-gold',
  replied: 'badge-blue',
  escalated: 'badge-red',
  resolved: 'badge-green',
  closed: 'badge-ink',
};

const statuses = ['all', 'open', 'pending', 'replied', 'escalated', 'resolved', 'closed'];

export default function AdminSupport() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    supabase
      .from('support_tickets')
      .select('*, profiles(full_name, email)')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setTickets(data as SupportTicket[]);
        setLoading(false);
      });
  }, []);

  const filtered = tickets.filter((t) => {
    if (filter !== 'all' && t.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return t.subject.toLowerCase().includes(q) || t.ticket_number.toLowerCase().includes(q) || (t.profiles?.email || '').toLowerCase().includes(q);
    }
    return true;
  });

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('support_tickets').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    if (!error) {
      setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    }
  };

  if (loading) return <div className="flex justify-center py-12"><div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-ink-900 mb-6">Support Tickets</h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by subject, ticket #, or email..." className="input-field pl-12" />
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field max-w-[180px]">
          {statuses.map((s) => <option key={s} value={s}>{s === 'all' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      <div className="table-wrap">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink-400 uppercase border-b border-ink-100">
              <th className="py-3 pr-4">Ticket</th>
              <th className="py-3 pr-4">Customer</th>
              <th className="py-3 pr-4">Category</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-8 text-ink-400">No tickets found.</td></tr>
            ) : (
              filtered.map((ticket) => (
                <tr key={ticket.id} className="border-b border-ink-50 hover:bg-ink-50">
                  <td className="py-3 pr-4">
                    <a href={`/support-tickets/${ticket.id}`} className="font-medium text-ink-900 hover:text-gold-600 block">
                      {ticket.subject}
                    </a>
                    <span className="text-xs text-ink-400 font-mono">{ticket.ticket_number}</span>
                  </td>
                  <td className="py-3 pr-4 text-ink-600">
                    {ticket.profiles?.full_name || 'Unknown'}
                    <span className="block text-xs text-ink-400">{ticket.profiles?.email}</span>
                  </td>
                  <td className="py-3 pr-4 capitalize text-ink-600">{ticket.category}</td>
                  <td className="py-3 pr-4">
                    <select
                      value={ticket.status}
                      onChange={(e) => updateStatus(ticket.id, e.target.value)}
                      className={`text-xs font-medium rounded-full px-3 py-1 border-0 cursor-pointer ${statusColors[ticket.status] || 'badge-ink'}`}
                    >
                      {statuses.filter((s) => s !== 'all').map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="py-3 pr-4 text-xs text-ink-400">{new Date(ticket.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
        {statuses.filter((s) => s !== 'all').map((s) => {
          const count = tickets.filter((t) => t.status === s).length;
          return (
            <div key={s} className="card p-4 text-center">
              <p className="text-2xl font-bold text-ink-900">{count}</p>
              <p className="text-xs text-ink-400 capitalize">{s}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
