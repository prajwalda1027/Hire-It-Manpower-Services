import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Sparkles, Menu, X, ShieldCheck, HeartPulse } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface HeaderProps {
  onOpenBooking: (initialService?: string) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Sleek Top Banner Bar */}
      <div className="bg-brand-navy-950 text-white text-xs py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 font-sans">
          <div className="flex items-center gap-1.5 text-blue-200">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Serving Bengaluru 24/7: Standard Cleaning, Live-In Maids & Nursing Care</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a 
              href={`tel:${BUSINESS_INFO.phoneRaw}`} 
              className="flex items-center gap-1 hover:text-brand-blue-100 transition duration-150 font-semibold"
              id="top-phone-link"
            >
              <Phone className="w-3.5 h-3.5 text-brand-blue-500 fill-brand-blue-500" />
              <span>Call 24/7: {BUSINESS_INFO.phone}</span>
            </a>
            <span className="text-gray-600 hidden sm:inline">|</span>
            <a 
              href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Hire%20It%20Manpower%20Services,%20I%20would%20like%20to%20inquire%20about%20your%20home%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition duration-150 font-semibold"
              id="top-wa-link"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3' 
          : 'bg-white border-b border-slate-50 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo matching the exact Sleek Layout design */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-slate-900 group-hover:text-brand-blue-600 transition-colors leading-none">
                HIRE IT
              </span>
              <span className="font-sans font-bold text-[10px] tracking-[0.2em] text-brand-blue-600 uppercase leading-none mt-1">
                MANPOWER SERVICES
              </span>
            </div>
          </a>

          {/* Core Desktop Navigation links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-brand-blue-600 transition">
              Services
            </a>
            <a href="#calculator" className="hover:text-brand-blue-600 transition">
              Cost Estimator
            </a>
            <a href="#about" className="hover:text-brand-blue-600 transition">
              Why Choose Us
            </a>
            <a href="#areas" className="hover:text-brand-blue-600 transition">
              Sectors Served
            </a>
            <a href="#reviews" className="hover:text-brand-blue-600 transition">
              Verified Reviews
            </a>
          </nav>

          {/* Desktop Right Hand CTA Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={`tel:${BUSINESS_INFO.phoneRaw}`} 
              className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg font-sans font-semibold text-sm text-slate-700 hover:bg-slate-50 hover:border-brand-blue-600 hover:text-brand-blue-600 transition"
              id="header-tap-to-call"
            >
              <Phone className="w-4 h-4 text-emerald-500 fill-emerald-500" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <button 
              onClick={() => onOpenBooking()}
              className="px-6 py-3 bg-brand-blue-600 text-white rounded-lg font-sans font-bold text-sm tracking-wide shadow-lg shadow-brand-blue-100/50 hover:bg-brand-blue-700 active:translate-y-0.5 transition"
              id="header-booking-cta"
            >
              Book Online Now
            </button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a 
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="p-2 bg-brand-blue-50 hover:bg-brand-blue-100 text-brand-blue-600 rounded-xl transition"
              aria-label="Call Business Now"
            >
              <Phone className="w-5 h-5 fill-current" />
            </a>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl transition"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Slidedown Mobile Menu layout */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-2xl animate-fade-in">
          <div className="px-5 py-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 pb-2">
              <a 
                href={`tel:${BUSINESS_INFO.phoneRaw}`} 
                className="flex items-center justify-center gap-2 py-3 bg-brand-blue-50 border border-brand-blue-100 text-brand-blue-600 rounded-xl font-sans font-bold text-sm text-center"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Phone</span>
              </a>
              <a 
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Hire%20It%20Manpower%20Services,%20I%20want%20to%20hire%20domestic%20help.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl font-sans font-bold text-sm text-center"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>

            <hr className="border-gray-100" />

            <div className="flex flex-col gap-3 font-sans">
              <a 
                href="#services" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 font-medium text-base text-gray-700 hover:text-brand-blue-600"
              >
                Our Services
              </a>
              <a 
                href="#calculator" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 font-medium text-base text-gray-700 hover:text-brand-blue-600"
              >
                Cost Estimator Calculator
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 font-medium text-base text-gray-700 hover:text-brand-blue-600"
              >
                About & Why Us
              </a>
              <a 
                href="#areas" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 font-medium text-base text-gray-700 hover:text-brand-blue-600"
              >
                Bengaluru Areas Serviced
              </a>
              <a 
                href="#reviews" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 font-medium text-base text-gray-700 hover:text-brand-blue-600"
              >
                Verified Testimonials
              </a>
            </div>

            <hr className="border-gray-100" />

            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 bg-brand-blue-600 hover:bg-brand-blue-700 text-white rounded-lg font-sans font-bold text-base tracking-wide text-center shadow-lg shadow-brand-blue-100/50"
            >
              Book Online Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
