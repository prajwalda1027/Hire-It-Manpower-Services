import React, { useState, useEffect } from 'react';
import { X, Calendar, UserCheck, MessageSquare, PhoneCall, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES_DATA } from '../data';
import { ServiceType } from '../types';

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  preFilledDetails?: {
    serviceName: string;
    price: number;
    summary: string;
  } | null;
}

export default function CallbackModal({ isOpen, onClose, preFilledDetails }: CallbackModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form Fields State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [areaName, setAreaName] = useState('');
  const [serviceType, setServiceType] = useState<string>('deep');
  const [customMessage, setCustomMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Update state if preFilled details are fed dynamically
  useEffect(() => {
    if (preFilledDetails) {
      const match = SERVICES_DATA.find(s => s.name === preFilledDetails.serviceName);
      if (match) {
        setServiceType(match.id);
      }
      setStep(1); // Reset
    }
  }, [preFilledDetails, isOpen]);

  if (!isOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please specify your name first');
      return;
    }
    const cleansedPhone = phone.replace(/\D/g, '');
    if (cleansedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number');
      return;
    }
    if (!areaName.trim()) {
      setErrorMsg('Please enter your Bengaluru locality or PIN');
      return;
    }

    setStep(2);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  // Pre filled WhatsApp message generator based on detailed wizard parameters
  const getWhatsAppSubmitLink = () => {
    const activeService = SERVICES_DATA.find(s => s.id === serviceType) || SERVICES_DATA[0];
    const specStr = preFilledDetails?.summary || `Custom request for ${activeService.name}`;
    const priceStr = preFilledDetails?.price 
      ? `Estimated Cost: ₹${preFilledDetails.price.toLocaleString('en-IN')}` 
      : 'Pricing: Ask coordinator during callback';

    const text = `Hello HIRE IT MANPOWER SERVICES,

I would like to request an online callback for household help booking.

👤 *CLIENT CONTACT*: ${name}
📞 *PHONE*: ${phone}
📍 *LOCALITY/PIN*: ${areaName} (Bengaluru)
🧹 *SERVICE CHOICE*: ${activeService.name}
📊 *SPECIFICATION*: ${specStr}
🪙 *PRICING*: ${priceStr}
📝 *ADDITIONAL NOTE*: ${customMessage || 'No extra notes'}

Please match me with a background-checked specialist immediately!`;

    return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 font-sans">
      
      {/* Dark blur overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity duration-300" 
      />

      {/* Main Container Card */}
      <div className="relative bg-white w-full max-w-lg rounded-xl border border-slate-100 shadow-2xl overflow-hidden z-10 animate-scale-up">
        
        {/* Banner with spark indicators */}
        <div className="bg-slate-900 px-6 py-4 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-blue-500 animate-pulse" />
            <h3 className="font-display font-bold text-sm sm:text-base tracking-tight text-white">
              {isSubmitted ? 'Booking Initialized!' : 'Rapid Callback Registration'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 border border-white/10 hover:border-white/20 rounded-lg hover:bg-white/5 transition"
            aria-label="Close booking modal"
          >
            <X className="w-4 h-4 text-slate-300" />
          </button>
        </div>

        {/* Dynamic Screens */}
        <div className="p-6 sm:p-8 text-left">
          {isSubmitted ? (
            /* Success confirmation screen */
            <div className="space-y-6 text-center py-4">
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto shadow-sm border border-teal-100">
                <CheckCircle className="w-7 h-7 fill-current" />
              </div>
              
              <div className="space-y-2">
                <h4 className="font-sans font-black text-xl text-slate-900">Awesome, {name}!</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
                  We have registered your callback slot on our Bengaluru dashboard. A localized coordinator will call you back on <strong>{phone}</strong> within 15-30 minutes.
                </p>
              </div>

              {/* Direct Instant WhatsApp boost action */}
              <div className="bg-brand-blue-50/50 p-5 rounded-lg border border-brand-blue-105 space-y-3.5">
                <p className="font-sans font-bold text-xs text-slate-900 leading-snug">
                  Want same day staff matching? Boost your request directly to our 24/7 WhatsApp dispatch desk:
                </p>
                <a
                  href={getWhatsAppSubmitLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-green-500 hover:bg-green-600 text-white font-sans font-extrabold text-xs uppercase tracking-wider rounded-lg shadow-sm flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Send WhatsApp Match Request</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                    onClose();
                  }}
                  className="px-6 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-sans font-bold text-xs rounded-lg"
                >
                  Done, Go Back to site
                </button>
              </div>
            </div>
          ) : (
            /* Standard form steps */
            <div className="space-y-6">
              
              {/* Steps slider bar */}
              <div className="flex items-center gap-2 pb-2">
                <div className={`flex-1 h-1.5 rounded-lg ${step >= 1 ? 'bg-brand-blue-600' : 'bg-slate-100'}`} />
                <div className={`flex-1 h-1.5 rounded-lg ${step >= 2 ? 'bg-brand-blue-600' : 'bg-slate-100'}`} />
                <span className="font-sans font-extrabold text-[10px] uppercase text-slate-400 tracking-wider ml-1">Step {step} of 2</span>
              </div>

              {step === 1 ? (
                /* Step 1 Form fields */
                <form onSubmit={handleNextStep} className="space-y-4">
                  
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-705">Full Name:</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Srikant Iyer"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      className="w-full px-4 py-3 border border-slate-200 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs sm:text-sm font-semibold bg-slate-50/25"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-705">Phone Number:</label>
                      <input
                        type="tel"
                        required
                        maxLength={13}
                        placeholder="e.g. 98860xxxxx"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        className="w-full px-4 py-3 border border-slate-200 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs sm:text-sm font-semibold bg-slate-50/25"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-slate-705">Bengaluru Area / PIN:</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. JP Nagar 560078"
                        value={areaName}
                        onChange={(e) => {
                          setAreaName(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        className="w-full px-4 py-3 border border-slate-200 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs sm:text-sm font-semibold bg-slate-50/25"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="text-rose-500 font-sans font-medium text-xs flex items-center gap-1.5 bg-rose-50 border border-rose-100 p-2.5 rounded-lg">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </p>
                  )}

                  <hr className="border-slate-100 pt-2" />

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-3 border border-slate-200 text-slate-500 hover:bg-slate-50 rounded-lg font-sans font-bold text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-slate-900 text-white hover:bg-slate-950 rounded-lg font-sans font-bold text-xs transition active:translate-y-0.5 shadow-sm"
                    >
                      Continue &rarr;
                    </button>
                  </div>

                </form>
              ) : (
                /* Step 2 Form fields */
                <form onSubmit={handleFinalSubmit} className="space-y-4">
                  
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-705">Confirm Required Core Assistance:</label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs sm:text-sm font-semibold bg-white text-slate-750"
                    >
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.id}>{srv.name} (from ₹{srv.basePrice})</option>
                      ))}
                    </select>
                  </div>

                  {preFilledDetails?.summary && (
                    <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-150 text-xs">
                      <span className="font-bold text-slate-450 uppercase text-[9px] tracking-wider block">Calculated Scope:</span>
                      <p className="font-semibold text-slate-700 mt-0.5">{preFilledDetails.summary}</p>
                      <p className="font-bold text-brand-blue-600 mt-1">Est Price: ₹{preFilledDetails.price.toLocaleString('en-IN')}</p>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-slate-705">Special Instructions / Custom requirements (Optional):</label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Infant nurse needed for twin babies, 24H live-in. Pre-prepared South Indian meals required."
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      className="w-full px-4 py-3 border border-slate-200 focus:border-brand-blue-500 focus:ring-1 focus:ring-brand-blue-500/10 rounded-lg text-xs bg-slate-50/25"
                    />
                  </div>

                  <hr className="border-slate-100 pt-2" />

                  <div className="flex justify-between gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-3 border border-slate-205 text-slate-505 hover:bg-slate-50 rounded-lg text-xs font-sans font-bold"
                    >
                      &larr; Back
                    </button>
                    
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-5 py-3 bg-slate-900 text-white hover:bg-slate-950 rounded-lg text-xs font-sans font-bold shadow-sm cursor-pointer"
                        id="modal-final-submit"
                      >
                        Reserve Direct Call Back
                      </button>
                    </div>
                  </div>

                </form>
              )}

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-extrabold font-sans text-center">
                <UserCheck className="w-4 h-4 text-emerald-500 fill-emerald-50/50" />
                <span>24/7 Backoffice Coordinators Active</span>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
