import React, { useState } from 'react';
import { ShieldCheck, Award, ThumbsUp, MapPin, Sparkles, PhoneCall } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface HeroProps {
  onQuoteSubmit: (pincode: string, bhkSize: string) => void;
  onOpenBooking: () => void;
  heroImageSrc: string;
}

export default function Hero({ onQuoteSubmit, onOpenBooking, heroImageSrc }: HeroProps) {
  const [pincode, setPincode] = useState('');
  const [bhkSize, setBhkSize] = useState('2 BHK');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick validation for Bengaluru PIN code matching 560xxx series
    if (!pincode) {
      setError('Please enter your PIN code');
      return;
    }
    
    const pinDigits = pincode.replace(/\D/g, '');
    if (pinDigits.length !== 6 || !pinDigits.startsWith('560')) {
      setError('Please enter a valid 6-digit Bengaluru PIN code (starts with 560)');
      return;
    }

    setError('');
    onQuoteSubmit(pinDigits, bhkSize);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-br from-white to-blue-50/50">
      {/* Absolute Grid Background Accents */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-blue-50 border border-brand-blue-100 rounded-lg text-brand-blue-600 font-sans font-semibold text-xs tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-brand-blue-500" />
              <span>Bengaluru’s Premium Multi-Service Agency</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.25rem] leading-tight text-slate-900 tracking-tight">
              Come Home to Freshness.<br />
              <span className="text-brand-blue-600">Elite Cleaning & Helpers</span> in Bengaluru.
            </h1>

            <p className="font-sans text-slate-500 text-base sm:text-lg leading-relaxed max-w-2xl">
              Restore comfort with our 100% background-checked, certified professionals. Offering expert **Deep Cleaning, Experienced Maids, Nannies, Patient Care Nurses**, and **Chef services** across Bengaluru. Insured, bonded, and 100% satisfaction guaranteed.
            </p>

            {/* Micro value badges */}
            <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-slate-500 tracking-wider uppercase font-bold py-1">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold text-xs">✓</div>
                <span>Background-Checked Staff</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold text-xs">✓</div>
                <span>Fully Insured & Bonded</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold text-xs">✓</div>
                <span>Eco-Friendly Products</span>
              </div>
            </div>

            {/* Dynamic 2-Field Mini Booking/Quote Form - styled perfectly to Sleek layout quote bar */}
            <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-xl max-w-xl">
              <p className="font-sans font-bold text-xs text-slate-500 uppercase tracking-widest mb-3">
                Calculate your estimated quote instantly:
              </p>
              
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter PIN Code"
                    value={pincode}
                    onChange={(e) => {
                      setPincode(e.target.value.replace(/\D/g, ''));
                      if (error) setError('');
                    }}
                    className="w-full pl-10 pr-3 py-2.5 bg-slate-50 focus:ring-2 focus:ring-brand-blue-100 outline-none rounded-lg text-sm font-sans font-semibold text-slate-900 border border-slate-100"
                  />
                </div>

                <div className="flex-1">
                  <select
                    value={bhkSize}
                    onChange={(e) => setBhkSize(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 focus:ring-2 focus:ring-brand-blue-100 outline-none rounded-lg text-sm font-sans font-semibold text-slate-900 border border-slate-100 cursor-pointer"
                  >
                    <option value="1 BHK">1 BHK Home</option>
                    <option value="2 BHK">2 BHK Home</option>
                    <option value="3 BHK">3 BHK Home</option>
                    <option value="4 BHK">4 BHK Home</option>
                    <option value="penthouse">5+ BHK / Villa</option>
                    <option value="commercial">Commercial Unit</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="py-2.5 px-6 bg-slate-900 hover:bg-black text-white font-sans font-bold text-sm tracking-wide rounded-lg transition duration-150"
                  id="hero-get-quote-btn"
                >
                  Get Quote
                </button>
              </form>

              {error ? (
                <p className="text-rose-500 text-xs font-sans font-medium mt-2.5">
                  {error}
                </p>
              ) : (
                <p className="text-slate-400 text-[11px] font-sans mt-2">
                  *Enter your Bangalore PIN (e.g., 560001 to 560110) to confirm local slot coverage.
                </p>
              )}
            </div>
          </div>

          {/* Right Column Custom Image Layout with trust indicators */}
          <div className="lg:col-span-12 xl:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative group">
              {/* Outer clean halo matching Sleek design */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-brand-blue-600 to-teal-400 rounded-2xl blur-md opacity-25 group-hover:opacity-35 transition duration-500" />
              
              {/* Core Image wrapping container */}
              <div className="relative border border-slate-100 bg-white rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={heroImageSrc}
                  alt="Staff members smiling at Hire It Manpower Services"
                  className="w-full h-auto object-cover aspect-[4/3] sm:aspect-[16:11] lg:aspect-[3/4] xl:aspect-[4/5] scale-100 group-hover:scale-[1.01] transition duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Floating Trust Indicator */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
                    </span>
                    <div className="text-left">
                      <p className="font-sans font-bold text-xs text-slate-900">Staff Fully Available</p>
                      <p className="font-sans text-[10px] text-slate-500">Book same-day slots in Bengaluru</p>
                    </div>
                  </div>
                  <a 
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue-600 hover:bg-brand-blue-700 text-white rounded-lg text-[11px] font-sans font-bold transition-colors"
                  >
                    <PhoneCall className="w-3 h-3 fill-current" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
