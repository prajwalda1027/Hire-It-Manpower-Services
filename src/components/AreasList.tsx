import React, { useState } from 'react';
import { BANGALORE_AREAS, BUSINESS_INFO } from '../data';
import { Search, Check, HelpCircle, Phone, MessageSquare, Compass, Send } from 'lucide-react';

export default function AreasList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [coverageStatus, setCoverageStatus] = useState<'idle' | 'found' | 'not_found'>('idle');
  const [searchedPin, setSearchedPin] = useState('');

  // Filtering list
  const filteredAreas = BANGALORE_AREAS.filter(area => {
    const term = searchTerm.toLowerCase();
    return area.name.toLowerCase().includes(term) || area.pincode.includes(term);
  });

  const handlePincodeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchedPin) return;

    const query = searchedPin.trim();
    const match = BANGALORE_AREAS.find(area => area.pincode === query || area.name.toLowerCase() === query.toLowerCase());

    if (match) {
      setCoverageStatus('found');
      setSearchTerm(match.name);
    } else {
      setCoverageStatus('not_found');
    }
  };

  return (
    <section id="areas" className="py-24 bg-slate-50/30 text-left border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Explain Operational Coverage */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-blue-50 text-brand-blue-600 rounded-lg font-sans font-bold text-xs uppercase tracking-wider">
              <span>Bengaluru Geographies</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Local Doorstep Support Across Bengaluru Metro
            </h2>
            <p className="font-sans text-slate-500 text-xs sm:text-sm leading-relaxed">
              Our service coordinators are active throughout South and East Bangalore neighborhoods. With a centralized manpower hub near <strong>TV Club in Kumaraswamy Layout & Uttarahalli Hobli</strong>, your domestic assistant or deep cleaning crew is never more than 30-45 minutes away.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-4 rounded-xl border border-slate-150">
                <span className="font-display font-black text-2xl text-brand-blue-600">560xxx</span>
                <p className="font-sans text-xs text-slate-700 font-bold mt-1">PIN Codes Covered</p>
                <p className="font-sans text-[10px] text-slate-400 mt-0.5">Direct express dispatch</p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-150">
                <span className="font-display font-black text-2xl text-teal-600">24 Hours</span>
                <p className="font-sans text-xs text-slate-700 font-bold mt-1">Anytime Support</p>
                <p className="font-sans text-[10px] text-slate-400 mt-0.5">Emergency baby/sick care</p>
              </div>
            </div>

            {/* Quick check form */}
            <form onSubmit={handlePincodeSearch} className="space-y-3 bg-white p-5 rounded-xl border border-slate-200/60 shadow-sm mt-4">
              <span className="font-sans text-slate-400 text-xs font-bold uppercase tracking-widest block">
                Express Coverage Hotline:
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Area Name or PIN (560...)"
                  value={searchedPin}
                  onChange={(e) => {
                    setSearchedPin(e.target.value);
                    if (coverageStatus !== 'idle') setCoverageStatus('idle');
                  }}
                  className="flex-grow px-3.5 py-2.5 border border-slate-205 focus:border-brand-blue-650 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs font-sans font-semibold bg-slate-50/50"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-slate-900 text-white rounded-lg font-sans font-bold text-xs hover:bg-black transition-colors"
                >
                  Check Coverage
                </button>
              </div>

              {coverageStatus === 'found' && (
                <p className="text-teal-600 font-sans font-bold text-xs flex items-center gap-1 mt-1">
                  ✓ Yes! We support your locality with active professionals! Contact us below.
                </p>
              )}
              {coverageStatus === 'not_found' && (
                <div className="mt-1 space-y-1">
                  <p className="text-amber-600 font-sans font-semibold text-xs leading-normal">
                    ⚠️ Location coordinates checked. Let us custom-arrange helpers from our central pool!
                  </p>
                  <a 
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-1 text-xs font-black text-brand-blue-600 hover:underline"
                  >
                    <span>Request Coordinator Assistance &rarr;</span>
                  </a>
                </div>
              )}
            </form>
          </div>

          {/* Right Column - Interactive filter lists */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-slate-200/60 shadow-sm">
            
            {/* Search inputs */}
            <div className="relative mb-6">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 animate-none">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search amongst listed Bengaluru areas (e.g., Banashankari, Koramangala, JP Nagar...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-200 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs sm:text-sm font-sans font-semibold bg-slate-50/30"
              />
            </div>

            {/* Area Grid List wrapper */}
            <div className="max-h-80 overflow-y-auto pr-2 space-y-2 border border-slate-100 rounded-lg p-3 bg-slate-50/10">
              {filteredAreas.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredAreas.map((area, index) => (
                    <div 
                      key={index}
                      onClick={() => {
                        setSearchTerm(area.name);
                        setSearchedPin(area.pincode);
                        setCoverageStatus('found');
                      }}
                      className="bg-white p-3 rounded-lg border border-slate-150 hover:border-brand-blue-500/30 hover:bg-brand-blue-50/10 transition cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="font-sans font-bold text-slate-950 text-xs sm:text-sm">{area.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-slate-400 font-semibold group-hover:text-slate-600">{area.pincode}</span>
                        {area.popular && (
                          <span className="bg-emerald-50 text-emerald-600 text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-lg">Core</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 space-y-2">
                  <Compass className="w-8 h-8 text-slate-300 mx-auto animate-spin-slow" />
                  <p className="font-sans font-bold text-xs text-slate-500">No neighborhood matches found in list</p>
                  <p className="font-sans text-[10px] text-slate-400 max-w-xs mx-auto">No worries! We can arrange dedicated maids, chefs and patient-care staff outside these circles too.</p>
                </div>
              )}
            </div>

            {/* Popular quick links */}
            <div className="mt-5 space-y-2">
              <span className="font-sans text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Popular Core Areas:</span>
              <div className="flex flex-wrap gap-1.5">
                {BANGALORE_AREAS.filter(a => a.popular).slice(0, 6).map((a, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSearchTerm(a.name);
                      setSearchedPin(a.pincode);
                      setCoverageStatus('found');
                    }}
                    className="px-2.5 py-1.5 bg-slate-50 hover:bg-brand-blue-50/80 text-slate-600 hover:text-brand-blue-700 rounded-lg text-[10px] font-sans font-bold border border-slate-150 transition"
                  >
                    {a.name} ({a.pincode})
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
