import { useState, useEffect } from 'react';
import { SERVICES_DATA, BUSINESS_INFO } from '../data';
import { ServiceType } from '../types';
import { Calendar, HelpCircle, MessageSquare, Sparkles, Check, CheckCircle, ShieldCheck } from 'lucide-react';

interface CalculatorProps {
  selectedServiceId: ServiceType;
  onServiceSelect: (id: ServiceType) => void;
  onOpenBookingWithDetails: (details: {
    serviceName: string;
    price: number;
    summary: string;
  }) => void;
  initialQuoteValues?: { pincode: string; bhkSize: string } | null;
}

export default function Calculator({ 
  selectedServiceId, 
  onServiceSelect, 
  onOpenBookingWithDetails,
  initialQuoteValues 
}: CalculatorProps) {
  // Bedrooms/Bathrooms state for Cleaning services
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);

  // Maid/Carer hours or configuration
  const [hoursPerDay, setHoursPerDay] = useState<number>(2);
  const [liveInType, setLiveInType] = useState<'part_time' | 'full_time_live_in'>('part_time');
  const [isChefSpecalized, setIsChefSpecialized] = useState<boolean>(false);
  const [personCount, setPersonCount] = useState<number>(4);

  // General Frequency / Recurrence of service
  const [frequency, setFrequency] = useState<'one_time' | 'weekly' | 'monthly'>('one_time');

  // Trigger state matching if hero mini form submitted bhkSize
  useEffect(() => {
    if (initialQuoteValues) {
      const { bhkSize } = initialQuoteValues;
      if (bhkSize.includes('1')) {
        setBedrooms(1);
        setBathrooms(1);
      } else if (bhkSize.includes('2')) {
        setBedrooms(2);
        setBathrooms(2);
      } else if (bhkSize.includes('3')) {
        setBedrooms(3);
        setBathrooms(3);
      } else if (bhkSize.includes('4')) {
        setBedrooms(4);
        setBathrooms(4);
      } else if (bhkSize.includes('penthouse')) {
        setBedrooms(5);
        setBathrooms(4);
      }
    }
  }, [initialQuoteValues]);

  // Find active service description
  const activeService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];

  // Dynamic clean Pricing Engine in India Rupees
  const calculatePrice = () => {
    let price = activeService.basePrice;

    switch (selectedServiceId) {
      case 'deep':
        // Base is for 2 BHK, 2 Bathrooms. Add extra
        const extraBeds = Math.max(0, bedrooms - 2);
        const extraBaths = Math.max(0, bathrooms - 2);
        price += extraBeds * activeService.multiplier;
        price += extraBaths * 400;
        break;
      
      case 'standard':
        // Base is for 2 BHK, 2 Bathrooms
        const stdExtraBeds = Math.max(0, bedrooms - 2);
        const stdExtraBaths = Math.max(0, bathrooms - 2);
        price += stdExtraBeds * activeService.multiplier;
        price += stdExtraBaths * 300;
        break;

      case 'move_out':
        // Base is for 2 BHK, 2 Bathrooms
        const mvExtraBeds = Math.max(0, bedrooms - 2);
        const mvExtraBaths = Math.max(0, bathrooms - 2);
        price += mvExtraBeds * activeService.multiplier;
        price += mvExtraBaths * 450;
        break;

      case 'part_time_maid':
        // Base ₹2200 is for 1 hour/day. Add ₹400 per extra hour
        const extraHours = Math.max(0, hoursPerDay - 1);
        price += extraHours * activeService.multiplier;
        break;

      case 'live_in_maid':
        if (liveInType === 'full_time_live_in') {
          price += 4000; // premium live-in cooks/organize
        }
        break;

      case 'babysitter':
        if (hoursPerDay > 8) {
          price += (hoursPerDay - 8) * 800; // overtime per hour monthly
        }
        if (liveInType === 'full_time_live_in') {
          price += 3500;
        }
        break;

      case 'nursing_care':
        if (liveInType === 'full_time_live_in') {
          price += 5000; // 24H bedridden care
        }
        break;

      case 'cook_chef':
        // Base cook price ₹4499 is for up to 3 people. Add ₹800 check for 4+ people
        if (personCount > 3) {
          price += Math.min(4, personCount - 3) * activeService.multiplier;
        }
        if (isChefSpecalized) {
          price += 1500; // multi cuisine addition
        }
        break;
    }

    // Frequency discount structure
    if (frequency === 'weekly') {
      // 10% discount on single occurrences
      price = Math.round(price * 0.9);
    } else if (frequency === 'monthly' && (selectedServiceId === 'deep' || selectedServiceId === 'standard' || selectedServiceId === 'move_out')) {
      // Recurring discount
      price = Math.round(price * 0.85);
    }

    return price;
  };

  const calculatedCost = calculatePrice();

  // Get service brief summary
  const getBookingSummaryString = () => {
    let summary = `Hire It ${activeService.name}`;
    if (['deep', 'standard', 'move_out'].includes(selectedServiceId)) {
      summary += ` Service for ${bedrooms} BHK & ${bathrooms} Bathrooms`;
    } else if (selectedServiceId === 'part_time_maid') {
      summary += ` for ${hoursPerDay} Hours Daily`;
    } else if (selectedServiceId === 'cook_chef') {
      summary += ` for ${personCount} Persons (${isChefSpecalized ? 'Multi-cuisine Special' : 'Standard Meals'})`;
    } else if (['live_in_maid', 'babysitter', 'nursing_care'].includes(selectedServiceId)) {
      summary += ` (${liveInType === 'full_time_live_in' ? 'Full 24-Hour Live-in' : 'Normal Daytime Shift'})`;
    }
    summary += ` • Frequency: ${frequency === 'one_time' ? 'One-time session' : frequency === 'weekly' ? 'Weekly subscription' : 'Monthly continuous contract'}`;
    return summary;
  };

  // Pre-filled WhatsApp link generator (with gorgeous emojis and clean formatting so the WhatsApp message converts flawlessly!)
  const getWhatsAppBookingLink = () => {
    const summary = getBookingSummaryString();
    const text = `Hello HIRE IT MANPOWER SERVICES, 

I would like to book a verified professional through your online portal. 

🧹 *SERVICE SELECTED*: ${activeService.name}
📊 *SPECIFICATION*: ${summary}
🏡 *ESTIMATED COST*: ₹${calculatedCost.toLocaleString('en-IN')}${selectedServiceId.includes('maid') || selectedServiceId.includes('care') || selectedServiceId.includes('cook') ? ' per month' : ''}
📍 *CITY LOCATION*: Bengaluru (Karnataka)

Please call or WhatsApp me back to confirm slot availability and team matching! Thanks.`;

    return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const isCleaningService = ['deep', 'standard', 'move_out'].includes(selectedServiceId);

  return (
    <section id="calculator" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-blue-50 text-brand-blue-600 rounded-lg font-sans font-semibold text-xs uppercase tracking-wider animate-none">
            <span>Dynamic Price Tool</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Estimate Your Service Charges Inside Bengaluru
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base max-w-2xl mx-auto text-center">
            Adjust bedrooms, bathrooms, working hours, or live-in tiers. Our dynamic pricing matches real house help wages and professional equipment overhead in Bangalore.
          </p>
        </div>

        {/* Outer Grid Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-50 rounded-2xl border border-slate-100 p-6 sm:p-8 lg:p-10">
          
          {/* Left Side: Scope Selection (7 columns) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-slate-250/30 flex flex-col justify-between space-y-8 text-left">
            
            {/* Step 1: Select/Change Service */}
            <div className="space-y-4">
              <label className="block font-sans font-bold text-slate-400 text-xs uppercase tracking-widest">
                Step 1: Choose The Core Assistance Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SERVICES_DATA.map((srv) => (
                  <button
                    key={srv.id}
                    onClick={() => onServiceSelect(srv.id)}
                    className={`p-3 rounded-lg border font-sans text-xs font-bold transition flex flex-col text-left justify-between h-20 ${
                      selectedServiceId === srv.id
                        ? 'border-brand-blue-600 bg-brand-blue-50/50 text-brand-blue-700 ring-2 ring-brand-blue-100'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                    id={`calc-service-select-${srv.id}`}
                  >
                    <span className="leading-tight block font-extrabold">{srv.name}</span>
                    <span className="text-[10px] text-slate-450 font-normal">Starting at ₹{srv.basePrice}</span>
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Step 2: Custom Counter Configuration */}
            <div className="space-y-5">
              <label className="block font-sans font-bold text-slate-400 text-xs uppercase tracking-widest">
                Step 2: Customize Service Size & Staff Hours
              </label>

              {/* CLEANING RANGE: Beds and Bath counters */}
              {isCleaningService && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Number of Bedrooms:</span>
                    <div className="flex items-center gap-3">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          onClick={() => setBedrooms(num)}
                          className={`w-10 h-10 rounded-lg font-sans font-bold text-sm transition-all ${
                            bedrooms === num
                              ? 'bg-slate-900 text-white shadow-sm'
                              : 'bg-slate-50 text-slate-700 hover:bg-slate-200/70 border border-slate-100'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Number of Bathrooms:</span>
                    <div className="flex items-center gap-3">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          onClick={() => setBathrooms(num)}
                          className={`w-10 h-10 rounded-lg font-sans font-bold text-sm transition-all ${
                            bathrooms === num
                              ? 'bg-slate-900 text-white shadow-sm'
                              : 'bg-slate-50 text-slate-700 hover:bg-slate-200/70 border border-slate-100'
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* DAILY MAID SERVICE: Hours counter */}
              {selectedServiceId === 'part_time_maid' && (
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-slate-700 block">
                    Daily Assistance Time needed: <span className="text-brand-blue-600 font-extrabold">{hoursPerDay} Hour{hoursPerDay > 1 ? 's' : ''} / Day</span>
                  </span>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4].map((h) => (
                      <button
                        key={h}
                        onClick={() => setHoursPerDay(h)}
                        className={`px-4 py-2 rounded-lg font-sans font-bold text-xs border transition-all ${
                          hoursPerDay === h
                            ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                            : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-200/70'
                        }`}
                      >
                        {h} {h > 1 ? 'Hrs' : 'Hr'} Daily
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400">
                    *Typical flat upkeep like utensils, mopping, and sweeping fits comfortably in 1-2 hours.
                  </p>
                </div>
              )}

              {/* LIVE IN HELPER, NANNY, NURSING: Live-in vs daytime shifts slider */}
              {['live_in_maid', 'babysitter', 'nursing_care'].map((id) => (
                selectedServiceId === id && (
                  <div key={id} className="space-y-3">
                    <span className="text-xs font-bold text-slate-700 block">Select Work Arrangement:</span>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setLiveInType('part_time')}
                        className={`p-4 rounded-lg border text-left font-sans text-xs flex flex-col justify-between h-20 transition-all ${
                          liveInType === 'part_time'
                            ? 'border-brand-blue-600 bg-brand-blue-50/50 text-brand-blue-700 font-bold shadow-sm'
                            : 'border-slate-200 text-slate-600 hover:border-slate-350'
                        }`}
                      >
                        <span className="font-extrabold uppercase text-[10px] tracking-wide text-brand-blue-600 block mb-1">Standard Shift</span>
                        <span className="text-xs text-slate-800 font-extrabold block">8 - 10 Hours Daytime</span>
                        <span className="text-[10px] text-slate-400 font-normal">Staff commutes daily</span>
                      </button>

                      <button
                        onClick={() => setLiveInType('full_time_live_in')}
                        className={`p-4 rounded-lg border text-left font-sans text-xs flex flex-col justify-between h-20 transition-all ${
                          liveInType === 'full_time_live_in'
                            ? 'border-brand-blue-600 bg-brand-blue-50/50 text-brand-blue-700 font-bold shadow-sm'
                            : 'border-slate-200 text-slate-600 hover:border-slate-350'
                        }`}
                      >
                        <span className="font-extrabold uppercase text-[10px] tracking-wide text-teal-650 block mb-1">24-Hour Live-in</span>
                        <span className="text-xs text-slate-800 font-extrabold block">Continuous Residential Help</span>
                        <span className="text-[10px] text-slate-400 font-normal">Staff stays at your residence</span>
                      </button>
                    </div>
                  </div>
                )
              ))}

              {/* COOK / CHEF: Persons counter + Cooking level check */}
              {selectedServiceId === 'cook_chef' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">Meal Portions / Family Size:</span>
                    <div className="flex flex-wrap items-center gap-2">
                      {[2, 3, 4, 6, 8].map((count) => (
                        <button
                          key={count}
                          onClick={() => setPersonCount(count)}
                          className={`px-4 py-2 rounded-lg font-sans font-bold text-xs border transition-all ${
                            personCount === count
                              ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                              : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-200/70'
                          }`}
                        >
                          Up to {count} Persons
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsChefSpecialized(!isChefSpecalized)}
                      className={`flex items-center gap-3 p-3.5 border rounded-lg text-left font-sans text-xs w-full cursor-pointer transition-all ${
                        isChefSpecalized 
                          ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350'
                      }`}
                    >
                      <input 
                        type="checkbox" 
                        checked={isChefSpecalized} 
                        onChange={() => {}} // handled by button click
                        className="rounded border-slate-200 text-amber-600 focus:ring-amber-500 h-4 w-4 pointer-events-none" 
                      />
                      <div>
                        <span className="text-xs font-bold block text-slate-900">Include Multi-Cuisine Specialized Chef Dishes</span>
                        <span className="text-[10px] text-slate-400 block font-normal mt-0.5">Enables complex South/North Indian snacks, baking or specialized diabetic diets</span>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <hr className="border-slate-100" />

            {/* Step 3: Frequency choice */}
            <div className="space-y-4">
              <label className="block font-sans font-bold text-slate-400 text-xs uppercase tracking-widest">
                Step 3: Select Service Occurrence
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setFrequency('one_time')}
                  className={`py-2.5 px-4 rounded-lg border font-sans text-xs font-bold text-center transition-all ${
                    frequency === 'one_time'
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  One-time Clean
                </button>
                <button
                  onClick={() => setFrequency('weekly')}
                  className={`py-2.5 px-4 rounded-lg border font-sans text-xs font-bold text-center relative transition-all ${
                    frequency === 'weekly'
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Weekly Clean
                  <span className="absolute -top-2.5 right-2 bg-emerald-500 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full">Save 10%</span>
                </button>
                <button
                  onClick={() => setFrequency('monthly')}
                  className={`py-2.5 px-4 rounded-lg border font-sans text-xs font-bold text-center relative transition-all ${
                    frequency === 'monthly'
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Monthly Contract
                  {isCleaningService && (
                    <span className="absolute -top-2.5 right-2 bg-emerald-500 text-white text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full">Save 15%</span>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* Right Side: Price Summary & Conversions (5 columns) - Premium dark slate panel */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 sm:p-8 rounded-xl flex flex-col justify-between relative overflow-hidden text-left shadow-xl shadow-slate-950/25 border border-slate-800">
            
            {/* Background vector accents */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-brand-blue-100" />
                <span className="font-sans font-bold text-xs tracking-wider uppercase text-blue-200">
                  ESTIMATOR SUMMARY
                </span>
              </div>

              {/* Big price block */}
              <div className="space-y-1">
                <span className="text-slate-400 text-xs uppercase font-sans tracking-widest block font-bold">Estimated Cost</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight">
                    ₹{calculatedCost.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm font-sans tracking-tight text-blue-200">
                    {selectedServiceId.includes('maid') || selectedServiceId.includes('care') || selectedServiceId.includes('cook') ? '/ month' : ''}
                  </span>
                </div>
                <p className="text-[10px] text-teal-400 font-sans font-semibold flex items-center gap-1.5 pt-1">
                  <span className="inline-block w-1.5 h-1.5 bg-teal-400 rounded-full"></span>
                  Includes service tax, agency insurance, & transport
                </p>
              </div>

              <hr className="border-slate-800" />

              {/* Details of Service Selected */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="font-sans font-extrabold text-base text-white">{activeService.name}</p>
                  <p className="font-sans text-xs text-slate-300 leading-relaxed font-normal">{activeService.shortDesc}</p>
                </div>

                <div className="space-y-2.5 bg-white/5 border border-slate-800/80 p-4 rounded-lg">
                  <span className="font-sans text-[10px] font-bold text-blue-300 uppercase tracking-widest block mb-1">
                    What we cover in this estimate:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {activeService.whatsIncluded.slice(0, 3).map((w, index) => (
                      <li key={index} className="flex gap-2 items-start text-left">
                        <CheckCircle className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Dynamic Buttons */}
            <div className="space-y-3 relative z-10 pt-8 lg:pt-0">
              {/* WhatsApp direct route */}
              <a
                href={getWhatsAppBookingLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-green-500 hover:bg-green-600 active:translate-y-0.5 text-white font-sans font-bold text-sm uppercase tracking-wider rounded-lg shadow-lg shadow-green-500/10 flex items-center justify-center gap-2 transition-colors"
                id="calc-whatsapp-btn"
              >
                <MessageSquare className="w-5 h-5 fill-current text-white" />
                <span>Confirm & Book on WhatsApp</span>
              </a>

              {/* Call-back wizard route */}
              <button
                onClick={() => onOpenBookingWithDetails({
                  serviceName: activeService.name,
                  price: calculatedCost,
                  summary: getBookingSummaryString()
                })}
                className="w-full py-3 border border-white/10 bg-white/5 hover:bg-white/10 active:translate-y-0.5 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="calc-callback-btn"
              >
                <span>Request Call Back</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-slate-400 font-sans text-[10px] uppercase font-bold tracking-widest text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>Zero Booking Deposits Required</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
