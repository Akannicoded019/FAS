import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { StoreLocation } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

export default function StoreLocator() {
  const [stores, setStores] = useState<StoreLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState<StoreLocation | null>(null);

  useEffect(() => {
    supabase
      .from('store_locations')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data) {
          setStores(data as StoreLocation[]);
          setSelectedStore(data[0] as StoreLocation);
        }
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title="Store Locator"
        subtitle="Find a Fashion Avenue Style store near you"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Store Locator' }]}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {stores.length === 0 ? (
          <p className="text-center text-ink-500 py-12">No store locations available yet.</p>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Store List */}
            <div className="lg:col-span-1 space-y-3">
              {stores.map((store) => (
                <button
                  key={store.id}
                  onClick={() => setSelectedStore(store)}
                  className={`card p-5 w-full text-left transition-all ${selectedStore?.id === store.id ? 'ring-2 ring-gold-400' : 'hover:shadow-md'}`}
                >
                  <h3 className="font-serif text-lg font-semibold text-ink-900">{store.name}</h3>
                  <p className="text-sm text-ink-500 mt-1">{store.address_line1}, {store.city}, {store.state}</p>
                  <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                    <Clock size={14} /> {store.hours}
                  </p>
                </button>
              ))}
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <div className="card overflow-hidden h-full">
                {selectedStore?.map_embed_url ? (
                  <iframe
                    src={selectedStore.map_embed_url}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={selectedStore.name}
                  />
                ) : (
                  <div className="h-96 flex items-center justify-center text-ink-400">
                    <MapPin size={32} className="mr-2" /> Map not available
                  </div>
                )}
                {selectedStore && (
                  <div className="p-5 border-t border-ink-100">
                    <h3 className="font-serif text-lg font-bold text-ink-900 mb-3">{selectedStore.name}</h3>
                    <div className="space-y-2 text-sm text-ink-600">
                      <p className="flex items-start gap-2">
                        <MapPin size={16} className="text-gold-500 flex-shrink-0 mt-0.5" />
                        <span>{selectedStore.address_line1}{selectedStore.address_line2 ? `, ${selectedStore.address_line2}` : ''}, {selectedStore.city}, {selectedStore.state} {selectedStore.postal_code}, {selectedStore.country}</span>
                      </p>
                      {selectedStore.phone && (
                        <p className="flex items-center gap-2">
                          <Phone size={16} className="text-gold-500" />
                          <a href={`tel:${selectedStore.phone}`} className="hover:text-gold-600">{selectedStore.phone}</a>
                        </p>
                      )}
                      {selectedStore.email && (
                        <p className="flex items-center gap-2">
                          <Mail size={16} className="text-gold-500" />
                          <a href={`mailto:${selectedStore.email}`} className="hover:text-gold-600">{selectedStore.email}</a>
                        </p>
                      )}
                      <p className="flex items-center gap-2 text-green-600">
                        <Clock size={16} /> {selectedStore.hours}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
