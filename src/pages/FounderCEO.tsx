import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { CeoProfile } from '../types';
import PageHeader from '../components/PageHeader';
import LoadingSpinner from '../components/LoadingSpinner';
import { Linkedin, Twitter, Instagram, Award, Mic, BookOpen, Quote } from 'lucide-react';

export default function FounderCEO() {
  const [ceo, setCeo] = useState<CeoProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('ceo_profile')
      .select('*')
      .eq('is_active', true)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setCeo(data as CeoProfile);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <PageHeader title="Founder & CEO" subtitle="The vision behind Fashion Avenue Style" />

      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        {ceo ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="card p-6 text-center sticky top-20">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-ink-100 border-4 border-gold-100">
                  {ceo.photo_url ? (
                    <img src={ceo.photo_url} alt={ceo.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-ink-400 text-4xl font-serif">
                      {ceo.full_name.charAt(0)}
                    </div>
                  )}
                </div>
                <h2 className="mt-4 font-serif text-xl font-bold text-ink-900">{ceo.full_name}</h2>
                <p className="text-sm text-gold-600 font-medium">{ceo.position}</p>

                <div className="flex justify-center gap-3 mt-4">
                  {ceo.linkedin_url && (
                    <a href={ceo.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-gold-500 transition-colors" aria-label="LinkedIn">
                      <Linkedin size={20} />
                    </a>
                  )}
                  {ceo.twitter_url && (
                    <a href={ceo.twitter_url} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-gold-500 transition-colors" aria-label="Twitter">
                      <Twitter size={20} />
                    </a>
                  )}
                  {ceo.instagram_url && (
                    <a href={ceo.instagram_url} target="_blank" rel="noopener noreferrer" className="text-ink-400 hover:text-gold-500 transition-colors" aria-label="Instagram">
                      <Instagram size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-2 space-y-8">
              {ceo.biography && (
                <section className="animate-fade-up">
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">Biography</h3>
                  <p className="text-ink-600 leading-relaxed whitespace-pre-line">{ceo.biography}</p>
                </section>
              )}

              {ceo.message && (
                <section className="bg-gold-50 rounded-xl p-6 border border-gold-100">
                  <Quote size={24} className="text-gold-400 mb-3" />
                  <h3 className="font-serif text-xl font-bold text-ink-900 mb-2">Message from the CEO</h3>
                  <p className="text-ink-600 leading-relaxed italic whitespace-pre-line">{ceo.message}</p>
                </section>
              )}

              {ceo.vision && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">Vision</h3>
                  <p className="text-ink-600 leading-relaxed whitespace-pre-line">{ceo.vision}</p>
                </section>
              )}

              {ceo.education && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">Education</h3>
                  <p className="text-ink-600 leading-relaxed whitespace-pre-line">{ceo.education}</p>
                </section>
              )}

              {ceo.experience && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">Experience</h3>
                  <p className="text-ink-600 leading-relaxed whitespace-pre-line">{ceo.experience}</p>
                </section>
              )}

              {ceo.professional_journey && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-3">Professional Journey</h3>
                  <p className="text-ink-600 leading-relaxed whitespace-pre-line">{ceo.professional_journey}</p>
                </section>
              )}

              {ceo.awards.length > 0 && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4 flex items-center gap-2">
                    <Award size={24} className="text-gold-500" /> Awards
                  </h3>
                  <div className="space-y-3">
                    {ceo.awards.map((award, i) => (
                      <div key={i} className="card p-4 flex items-start gap-3">
                        <Award size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-ink-900">{award.title}</p>
                          <p className="text-xs text-ink-400">{award.year}</p>
                          {award.description && <p className="text-sm text-ink-500 mt-1">{award.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {ceo.interviews.length > 0 && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4 flex items-center gap-2">
                    <Mic size={24} className="text-gold-500" /> Interviews
                  </h3>
                  <div className="space-y-3">
                    {ceo.interviews.map((interview, i) => (
                      <div key={i} className="card p-4 flex items-start gap-3">
                        <Mic size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-ink-900">{interview.title}</p>
                          <p className="text-xs text-ink-400">{interview.outlet} - {interview.date}</p>
                          {interview.url && (
                            <a href={interview.url} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-600 hover:text-gold-700 mt-1 inline-block">
                              Read interview
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {ceo.publications.length > 0 && (
                <section>
                  <h3 className="font-serif text-2xl font-bold text-ink-900 mb-4 flex items-center gap-2">
                    <BookOpen size={24} className="text-gold-500" /> Featured Publications
                  </h3>
                  <div className="space-y-3">
                    {ceo.publications.map((pub, i) => (
                      <div key={i} className="card p-4 flex items-start gap-3">
                        <BookOpen size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-ink-900">{pub.title}</p>
                          <p className="text-xs text-ink-400">{pub.publisher} - {pub.date}</p>
                          {pub.url && (
                            <a href={pub.url} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-600 hover:text-gold-700 mt-1 inline-block">
                              Read article
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        ) : (
          <p className="text-center text-ink-500 py-12">CEO profile coming soon. Please check back later.</p>
        )}
      </div>
    </>
  );
}
