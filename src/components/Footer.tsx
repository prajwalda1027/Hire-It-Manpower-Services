import { Sparkles, Phone, Mail, MapPin, Calendar, Clock, ChevronUp, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '../data';

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-350 font-sans border-t border-slate-900 relative z-10 pt-16 pb-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Core elements grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Company Brief block (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-gradient-to-tr from-brand-blue-600 to-teal-500 p-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-base tracking-wider text-white">
                  HIRE IT
                </span>
                <span className="font-sans font-bold text-[9px] tracking-[0.2em] text-brand-blue-500 uppercase leading-none mt-0.5">
                  MANPOWER SERVICES
                </span>
              </div>
            </a>

            <p className="text-xs text-justify text-slate-400 leading-normal font-light">
              We deliver premium residential housekeeping, corporate cleaning, vetted maids, certified preschool nannies, and companion patient nurses. Certified in Kumaraswamy Layout & Uttarahalli, Bengaluru. Focused on biometric security and leave substitutes.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3.5 text-xs text-slate-400">
                <MapPin className="w-4.5 h-4.5 text-brand-blue-500 mt-0.5 flex-shrink-0" />
                <span className="leading-snug">{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs text-slate-400">
                <Clock className="w-4.5 h-4.5 text-teal-400 flex-shrink-0" />
                <span>Operating hours: {BUSINESS_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Quick links lists (2 columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-xs tracking-widest text-slate-200 uppercase">Sitemap</h4>
            <ul className="space-y-2.5 text-xs font-light text-slate-400">
              <li><a href="#services" className="hover:text-brand-blue-500 transition">Our Services</a></li>
              <li><a href="#calculator" className="hover:text-brand-blue-500 transition">Pricing Estimator</a></li>
              <li><a href="#about" className="hover:text-brand-blue-500 transition">How it Works</a></li>
              <li><a href="#areas" className="hover:text-brand-blue-500 transition">Bengaluru Areas</a></li>
              <li><a href="#reviews" className="hover:text-brand-blue-500 transition">Client Feedbacks</a></li>
            </ul>
          </div>

          {/* Services categories quick jump (3 columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans font-bold text-xs tracking-widest text-slate-200 uppercase">Our Offerings</h4>
            <ul className="space-y-2.5 text-xs font-light text-slate-400">
              {SERVICES_DATA.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <a href="#calculator" className="hover:text-brand-blue-400 transition block">
                    {srv.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct CTA Callback support (3 columns) */}
          <div className="lg:col-span-3 space-y-5 bg-white/5 border border-white/5 p-5 rounded-lg">
            <h4 className="font-sans font-bold text-xs tracking-widest text-slate-200 uppercase">Request Call Back</h4>
            <p className="text-[11px] font-light text-slate-400 leading-normal">
              Need assistance selecting appropriate maids, cooks, or nursing providers?
            </p>
            <div className="space-y-2">
              <button 
                onClick={onOpenBooking}
                className="w-full py-2.5 bg-brand-blue-600 hover:bg-brand-blue-500 text-white rounded-lg font-sans font-bold text-xs shadow-md shadow-brand-blue-600/10 cursor-pointer"
              >
                Book Online Helper Now
              </button>
              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full py-2.5 border border-white/10 hover:border-white/20 text-white rounded-lg font-sans font-bold text-xs text-center flex items-center justify-center gap-2 transition"
                id="footer-call-btn"
              >
                <Phone className="w-3.5 h-3.5 text-teal-400 fill-teal-400" />
                <span>Call Hotline 24/7</span>
              </a>
            </div>
          </div>

        </div>

        {/* Lower Legal Bar footer elements */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 font-light font-sans">
            &copy; {new Date().getFullYear()} Hire It Manpower Services. All Rights Reserved. • Registered in Bengaluru National Capital Region (NCR), Karnataka.
          </p>

          <div className="flex items-center gap-4 text-[10px] text-slate-550 uppercase tracking-widest font-black">
            <button 
              onClick={handleScrollToTop}
              className="flex items-center gap-1.5 hover:text-white transition cursor-pointer"
            >
              <span>Back to Top</span>
              <ChevronUp className="w-4 h-4 text-slate-500 hover:text-white" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
