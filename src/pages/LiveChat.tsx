import { useState, useEffect, useRef } from 'react';
import { useSettings } from '../context/SettingsContext';
import PageHeader from '../components/PageHeader';
import { MessageCircle, Send, Phone, Mail, Clock, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ChatMessage {
  id: string;
  sender: 'customer' | 'agent';
  text: string;
  timestamp: Date;
}

export default function LiveChat() {
  const { settings } = useSettings();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [connected, setConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const customerMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'customer',
      text: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, customerMsg]);
    setInput('');

    setTimeout(() => {
      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'agent',
        text: 'Thank you for reaching out! A support agent will be with you shortly. In the meantime, you can also reach us at ' + (settings?.contact_email || 'favenue37@gmail.com'),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentMsg]);
    }, 1500);
  };

  const startChat = () => {
    setConnected(true);
    setMessages([{
      id: 'welcome',
      sender: 'agent',
      text: 'Welcome to Fashion Avenue Style Live Chat! How can we help you today?',
      timestamp: new Date(),
    }]);
  };

  return (
    <>
      <PageHeader
        title="Live Chat"
        subtitle="Chat with our customer support team in real time"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Customer Care', href: '/customer-care' }, { label: 'Live Chat' }]}
      />

      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        <div className="card overflow-hidden">
          {/* Chat Header */}
          <div className="bg-ink-950 text-white p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center text-ink-900">
              <Headphones size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Fashion Avenue Support</h3>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400" /> Online - 24/7
              </p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-80 overflow-y-auto p-4 bg-ink-50">
            {!connected ? (
              <div className="text-center py-12">
                <MessageCircle size={40} className="text-ink-300 mx-auto mb-3" />
                <p className="text-ink-500 mb-4">Start a chat with our support team</p>
                <button onClick={startChat} className="btn-primary">Start Chat</button>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
                        msg.sender === 'customer'
                          ? 'bg-ink-900 text-white rounded-br-sm'
                          : 'bg-white text-ink-900 rounded-bl-sm border border-ink-100'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <p className={`text-xs mt-1 ${msg.sender === 'customer' ? 'text-ink-400' : 'text-ink-400'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          {connected && (
            <form onSubmit={handleSend} className="flex items-center gap-2 p-3 border-t border-ink-100">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary px-4 py-2.5" aria-label="Send">
                <Send size={18} />
              </button>
            </form>
          )}
        </div>

        {/* Alternative Contact */}
        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <a href={`mailto:${settings?.contact_email || 'favenue37@gmail.com'}`} className="card p-4 text-center hover:shadow-md transition-shadow">
            <Mail size={20} className="text-gold-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-ink-900">Email</p>
            <p className="text-xs text-ink-500">{settings?.contact_email || 'favenue37@gmail.com'}</p>
          </a>
          <Link to="/support-tickets" className="card p-4 text-center hover:shadow-md transition-shadow">
            <Headphones size={20} className="text-gold-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-ink-900">Support Tickets</p>
            <p className="text-xs text-ink-500">Track your requests</p>
          </Link>
          <div className="card p-4 text-center">
            <Clock size={20} className="text-gold-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-ink-900">Hours</p>
            <p className="text-xs text-ink-500">24/7 - Always Open</p>
          </div>
        </div>
      </div>
    </>
  );
}
