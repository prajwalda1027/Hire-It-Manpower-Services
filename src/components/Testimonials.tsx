import { REVIEWS_DATA, BUSINESS_INFO } from '../data';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white text-left relative overflow-hidden border-t border-slate-50">
      {/* Decorative Blur BG */}
      <div className="absolute top-2/3 right-1/10 w-80 h-80 bg-brand-blue-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Title / Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 border-b border-slate-100 pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1 bg-brand-blue-50 text-brand-blue-600 px-3 py-1 rounded-lg text-xs font-sans font-extrabold tracking-wider uppercase animate-none">
              <span>Trusted Ratings</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Honest Feedback from Bengaluru Homes
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-xl">
              Real opinions taken directly from our Google My Business profile and local Justdial recommendations in Bengaluru, Karnataka.
            </p>
          </div>
          
          {/* Big Score Card */}
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/60 flex-shrink-0 self-start">
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="font-sans text-xs font-bold text-slate-900 mt-1">{BUSINESS_INFO.reviewsCount}</p>
            </div>
            <div className="border-l border-slate-200 pl-4">
              <span className="font-display font-black text-3xl text-slate-900 block leading-none">{BUSINESS_INFO.googleRating}</span>
              <span className="text-[10px] text-slate-400 font-sans tracking-widest uppercase font-black">Google Score</span>
            </div>
          </div>
        </div>

        {/* Reviews Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((rev) => (
            <div 
              key={rev.id}
              className="bg-white border border-slate-150/80 p-6 sm:p-7 rounded-xl relative hover:shadow-lg hover:border-brand-blue-100/30 transition duration-300 flex flex-col justify-between"
              id={`review-card-${rev.id}`}
            >
              <div className="space-y-5">
                {/* Header: Stars & Quote design */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-brand-blue-50/80 fill-current flex-shrink-0" />
                </div>

                {/* Review Core text */}
                <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center font-display font-bold text-brand-blue-600 uppercase text-sm select-none flex-shrink-0">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-sans font-bold text-slate-900 text-xs sm:text-sm leading-tight">{rev.name}</h4>
                    {rev.verified && (
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-600 fill-teal-50" title="Verified Customer" />
                    )}
                  </div>
                  <p className="font-sans text-[10px] text-slate-450 leading-none mt-1">
                    {rev.role} • <span className="font-medium text-slate-550">{rev.location}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
