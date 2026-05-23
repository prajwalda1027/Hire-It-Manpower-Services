import { CalendarRange, ShieldAlert, Sparkles, MapPin, BadgeHelp, ClipboardCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: <CalendarRange className="w-6 h-6 text-brand-blue-500" />,
      title: "Schedule Your Service Slot",
      desc: "Use our interactive pricing form or send a WhatsApp message. Pick a single-session, weekly slot, or a permanent monthly helper."
    },
    {
      num: "02",
      icon: <ShieldAlert className="w-6 h-6 text-emerald-500" />,
      title: "Vetted Dispatch & Safety Check",
      desc: "Our trained, biometric background-checked professionals arrive on-time equipped with the latest cleaning techniques or nursing guidelines."
    },
    {
      num: "03",
      icon: <Sparkles className="w-6 h-6 text-amber-500" />,
      title: "Enjoy A Renewed Sanctuary",
      desc: "Take back your valuable personal hours. Relax and return to an absolutely spotless, fresh, and healthily-sanatized home."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white text-left border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-blue-50 text-brand-blue-600 rounded-lg font-sans font-semibold text-xs uppercase tracking-wider">
            <span>Simple Process</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Seamless Domestic Support in 3 Easy Steps
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base">
            Professional housekeeping shouldn't be stressful. We handle everything from police verification to on-leave employee replacements.
          </p>
        </div>

        {/* 3 Step Sequence Card layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative">
          
          {/* Connecting line vector helper */}
          <div className="hidden lg:block absolute top-[68px] left-[15%] right-[15%] h-0.5 bg-slate-100 -z-10" />

          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl border border-slate-200 relative hover:shadow-xl transition-all duration-300 pb-10 text-left"
              id={`how-it-works-step-${index}`}
            >
              {/* Stepper badge inside white circle with custom shadow */}
              <div className="absolute top-6 right-8 w-9 h-9 bg-brand-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md shadow-brand-blue-100/50">
                {parseInt(step.num)}
              </div>

              {/* Icon */}
              <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-lg w-13 h-13 flex items-center justify-center mb-8">
                {step.icon}
              </div>

              {/* Details */}
              <div className="space-y-3">
                <h3 className="font-sans font-bold text-lg text-slate-900 tracking-tight leading-tight">
                  {step.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Extended Why Us facts */}
        <div className="mt-20 p-8 sm:p-10 rounded-xl bg-slate-900 text-white relative z-10 overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            
            <div className="space-y-2 border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:pr-6">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <ClipboardCheck className="w-5 h-5 text-emerald-400" />
                <span className="font-sans font-extrabold text-xs uppercase tracking-wider text-brand-blue-100">Police Verified</span>
              </div>
              <p className="font-display font-black text-2xl text-white">Full Biometric KYC</p>
              <p className="font-sans text-xs text-slate-400">Continuous background checks and legal records validation on all staff.</p>
            </div>

            <div className="space-y-2 border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:px-6">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Sparkles className="w-5 h-5 text-brand-blue-200" />
                <span className="font-sans font-extrabold text-xs uppercase tracking-wider text-brand-blue-100">Staff Replacement</span>
              </div>
              <p className="font-display font-black text-2xl text-white">No-Leave Disruptions</p>
              <p className="font-sans text-xs text-slate-400">If your regular maid or child carer goes on leave, we supply verified substitutes immediately.</p>
            </div>

            <div className="space-y-2 md:pl-6">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span className="font-sans font-extrabold text-xs uppercase tracking-wider text-brand-blue-100">Operational Scope</span>
              </div>
              <p className="font-display font-black text-2xl text-white">All Bengalurians Covered</p>
              <p className="font-sans text-xs text-slate-400">Direct doorstep service coverage in Uttarahalli, Koramangala, Whitefield, Jayanagar etc.</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
