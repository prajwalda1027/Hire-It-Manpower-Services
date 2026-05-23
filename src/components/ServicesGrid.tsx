import { useState } from 'react';
import { SERVICES_DATA, BUSINESS_INFO } from '../data';
import { Check, Sparkles, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { ServiceType } from '../types';

interface ServicesGridProps {
  onSelectService: (serviceId: ServiceType) => void;
  onOpenBooking: (serviceId: ServiceType) => void;
}

export default function ServicesGrid({ onSelectService, onOpenBooking }: ServicesGridProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'cleaning' | 'care' | 'helpers'>('all');

  const categories = {
    all: 'All Services',
    cleaning: 'Premium Cleaning',
    helpers: 'Domestic Helpers & Chefs',
    care: 'Nursing & Child Care'
  };

  const filteredServices = SERVICES_DATA.filter(service => {
    if (activeTab === 'all') return true;
    if (activeTab === 'cleaning') {
      return ['deep', 'standard', 'move_out'].includes(service.id);
    }
    if (activeTab === 'helpers') {
      return ['part_time_maid', 'live_in_maid', 'cook_chef'].includes(service.id);
    }
    if (activeTab === 'care') {
      return ['babysitter', 'nursing_care'].includes(service.id);
    }
    return true;
  });

  return (
    <section id="services" className="py-24 bg-slate-50/30 border-t border-slate-100 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Headings */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-blue-50 text-brand-blue-600 rounded-lg font-sans font-semibold text-xs uppercase tracking-wider">
            <span>Core Solutions</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Comprehensive Household Manpower
          </h2>
          <p className="font-sans text-slate-500 text-base leading-relaxed">
            From industrial floor restoration to round-the-clock elderly companionship and delicious home-style multi-cuisine South/North Indian cooking. We supply fully vetted, reliable human resources.
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {Object.entries(categories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`px-4 py-2 rounded-lg font-sans text-xs sm:text-sm font-bold tracking-wide transition duration-150 border ${
                activeTab === key
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-200'
                  : 'bg-white text-slate-600 border-slate-100 hover:border-slate-200 hover:bg-slate-50'
              }`}
              id={`tab-filter-${key}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Grid and list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:shadow-xl hover:border-brand-blue-100/60 active:translate-y-[1px] transition duration-300 flex flex-col group text-left"
              id={`service-card-${service.id}`}
            >
              {/* Image with badges */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-50">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Starting price flag */}
                <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-white font-sans text-xs font-semibold border border-white/5 text-right">
                  <span className="text-slate-400 font-medium block text-[9px] uppercase tracking-wide leading-none">Starting from</span>
                  <span className="text-sm font-bold text-white tracking-tight">
                    ₹{service.basePrice.toLocaleString('en-IN')}
                    <span className="text-[10px] text-slate-300 font-sans font-medium ml-1">
                      {service.id.includes('maid') || service.id.includes('care') || service.id.includes('cook') ? '/mo' : ''}
                    </span>
                  </span>
                </div>
 
                {/* Popular tags */}
                {['deep', 'live_in_maid', 'babysitter'].includes(service.id) && (
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-100/95 backdrop-blur-sm border border-teal-200 text-teal-700 rounded-lg text-[10px] font-sans font-extrabold uppercase tracking-widest leading-none shadow-sm">
                    <Sparkles className="w-3 h-3 text-teal-600 fill-teal-600 animate-pulse" />
                    <span>In Demand</span>
                  </div>
                )}
              </div>
 
              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-sans font-extrabold text-lg text-slate-900 tracking-tight leading-tight">
                    {service.name}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {service.shortDesc}
                  </p>
 
                  <hr className="border-slate-100" />
 
                  {/* Bullet inclusions */}
                  <div className="space-y-2">
                    <p className="font-sans text-[11px] font-bold text-slate-700 uppercase tracking-wider">What’s Included:</p>
                    <ul className="space-y-1.5">
                      {service.whatsIncluded.slice(0, 4).map((inc, i) => (
                        <li key={i} className="flex gap-2 text-xs text-slate-600 font-sans text-left">
                          <span className="flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-teal-600 font-extrabold" />
                          </span>
                          <span className="leading-tight">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
 
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => onSelectService(service.id)}
                    className="w-full py-2.5 border border-brand-blue-100 bg-brand-blue-50 text-brand-blue-700 hover:bg-brand-blue-100 font-sans font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer animate-none"
                  >
                    <span>Estimate Custom Price</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
 
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Hire%20It%20Manpower%20Services,%20I%20am%20interested%20in%20learning%20more%20and%20booking%20your%20[${encodeURIComponent(service.name)}]%20service.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white font-sans font-bold text-xs rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>Quick Book on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
