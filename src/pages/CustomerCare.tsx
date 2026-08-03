import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { Headphones, Mail, MessageSquare, Ticket, Package, CreditCard, Tag, RotateCcw, HelpCircle, AlertTriangle, MessageCircle } from 'lucide-react';

const careTopics = [
  { title: 'Help Center', description: 'Browse our FAQ for quick answers to common questions.', href: '/faq', icon: HelpCircle },
  { title: 'Contact Support', description: 'Send us a message and we will respond within 24 hours.', href: '/contact', icon: Mail },
  { title: 'Live Chat', description: 'Chat with our support team in real time, 24/7.', href: '/live-chat', icon: MessageCircle },
  { title: 'Support Tickets', description: 'Track your support requests and view replies.', href: '/support-tickets', icon: Ticket },
  { title: 'Report an Issue', description: 'Report a problem with your order or experience.', href: '/support-tickets/new?category=report', icon: AlertTriangle },
  { title: 'Delivery Issues', description: 'Report delayed, missing, or damaged deliveries.', href: '/support-tickets/new?category=delivery', icon: Package },
  { title: 'Payment Issues', description: 'Get help with payment errors, refunds, and billing.', href: '/support-tickets/new?category=payment', icon: CreditCard },
  { title: 'Product Complaints', description: 'Report quality issues or product discrepancies.', href: '/support-tickets/new?category=product', icon: Tag },
  { title: 'General Enquiries', description: 'Ask us anything — we are here to help.', href: '/support-tickets/new?category=general', icon: MessageSquare },
  { title: 'Returns', description: 'Learn about our return policy and start a return.', href: '/return-policy', icon: RotateCcw },
  { title: 'Refund Requests', description: 'Request a refund and track its status.', href: '/support-tickets/new?category=refund', icon: CreditCard },
];

export default function CustomerCare() {
  return (
    <>
      <PageHeader
        title="Customer Care Center"
        subtitle="We are committed to providing you with the best shopping experience. How can we help?"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Customer Care' }]}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {/* Quick Support Banner */}
        <div className="bg-ink-950 rounded-xl p-6 sm:p-8 text-white text-center mb-8">
          <Headphones size={32} className="text-gold-400 mx-auto mb-3" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold mb-2">24/7 Customer Support</h2>
          <p className="text-ink-300 text-sm">Our support team is available around the clock to assist you.</p>
        </div>

        {/* Care Topics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {careTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link
                key={topic.title}
                to={topic.href}
                className="card p-6 hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 mb-3 group-hover:bg-gold-100 transition-colors">
                  <Icon size={20} />
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink-900 mb-1">{topic.title}</h3>
                <p className="text-sm text-ink-500">{topic.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
