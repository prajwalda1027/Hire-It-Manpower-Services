import { UserCheck, Shield, Leaf, Star } from 'lucide-react';

export default function TrustBand() {
  const items = [
    {
      icon: <UserCheck className="w-6 h-6 text-brand-blue-500" />,
      title: "100% Background-Checked Staff",
      desc: "Every housekeeper, nurse or nanny is vetted with strictly validated Indian Aadhaar/police biometric traces so your home remains completely safe.",
      bg: "bg-blue-50/50"
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "Fully Insured & Bonded",
      desc: "Full comprehensive liability cover ensures complete absolute damage protection and zero physical liabilities on your family.",
      bg: "bg-emerald-50/50"
    },
    {
      icon: <Leaf className="w-6 h-6 text-teal-500" />,
      title: "Eco-Friendly Products Available",
      desc: "Zero toxic smells. Plant-based natural oils, sanitizers, and detergents are available to secure family health, pets, and children safety.",
      bg: "bg-teal-50/50"
    },
    {
      icon: <Star className="w-6 h-6 text-amber-500 fill-amber-300" />,
      title: "5-Star Rated Locally",
      desc: "Over 153+ high-scoring Google & Justdial client feedbacks across South Bengaluru verifying stellar diligence.",
      bg: "bg-amber-50/40"
    }
  ];

  return (
    <div className="bg-slate-50/75 border-y border-slate-100 py-10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className="flex gap-4 p-5 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition duration-150 text-left"
              id={`trust-badge-${idx}`}
            >
              <div className="flex-shrink-0 bg-slate-50 p-2.5 rounded-lg border border-slate-100 self-start">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-slate-900 text-sm leading-snug">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
