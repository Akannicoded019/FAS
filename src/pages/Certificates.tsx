import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Certificate } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import { FileText, Download, Calendar, Building2, FileBadge } from 'lucide-react';

export default function Certificates() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('certificates')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => {
        if (data) setCerts(data as Certificate[]);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader
        title="Certificates & Licenses"
        subtitle="Our official registrations, certifications, and partnerships"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Certificates' }]}
      />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {certs.length === 0 ? (
          <p className="text-center text-ink-500 py-12">Certificates will be displayed here soon.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {certs.map((cert) => (
              <div key={cert.id} className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gold-50 flex items-center justify-center flex-shrink-0">
                    {cert.thumbnail_url ? (
                      <img src={cert.thumbnail_url} alt={cert.title} className="w-full h-full object-contain rounded-lg" />
                    ) : (
                      <FileBadge size={28} className="text-gold-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-ink-900">{cert.title}</h3>
                    <p className="text-sm text-ink-500 mt-1">{cert.description}</p>
                    <div className="mt-3 space-y-1">
                      {cert.issuing_authority && (
                        <p className="text-xs text-ink-400 flex items-center gap-1.5">
                          <Building2 size={14} /> {cert.issuing_authority}
                        </p>
                      )}
                      {cert.date_issued && (
                        <p className="text-xs text-ink-400 flex items-center gap-1.5">
                          <Calendar size={14} /> Issued {new Date(cert.date_issued).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      )}
                    </div>
                    {cert.file_url && (
                      <a
                        href={cert.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm text-gold-600 hover:text-gold-700 font-medium"
                      >
                        <Download size={16} /> Download
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
