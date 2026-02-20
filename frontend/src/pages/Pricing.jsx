import { Link } from 'react-router-dom';
import { Check, Zap, Building2, ShieldCheck, Cpu } from 'lucide-react';

export default function Pricing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24">
      
      {/* --- HEADER --- */}
      <header className="py-24 text-center max-w-3xl mx-auto px-6">
        <h1 className="text-5xl font-black tracking-tight mb-6">
          Scalable Pricing for <br/> <span className="text-blue-600">Every Stage of Growth.</span>
        </h1>
        <p className="text-slate-500 text-lg font-medium">
          Choose the engine capacity that fits your logistics network. No hidden fees, just precision.
        </p>
      </header>

      {/* --- PRICING CARDS --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Tier 1: Operator (Starter) */}
        <PriceCard 
          tier="Starter"
          price="49"
          desc="Perfect for single-warehouse operations starting their automation journey."
          features={[
            "Up to 5 Operator Seats",
            "1 Active Warehouse",
            "1,000 SKU Capacity",
            "Standard Audit Logs",
            "Email Support"
          ]}
          buttonText="Start with Starter"
          link="/register"
        />

        {/* Tier 2: Professional (Most Popular) */}
        <PriceCard 
          tier="Professional"
          price="149"
          isFeatured={true}
          desc="The sweet spot for growing companies with multi-facility needs."
          features={[
            "Unlimited Operator Seats",
            "5 Administrator Seats",
            "Up to 10 Warehouses",
            "IoT Sensor Integration",
            "Automated Procurement",
            "Priority 24/7 Support"
          ]}
          buttonText="Deploy Professional"
          link="/register"
        />

        {/* Tier 3: Enterprise */}
        <PriceCard 
          tier="Enterprise"
          price="Custom"
          desc="High-volume logistics and global supply chain networks."
          features={[
            "Unlimited Everything",
            "Custom API Endpoints",
            "On-Premise Deployment",
            "Dedicated Account Manager",
            "SLA Guarantees",
            "Custom Security Audits"
          ]}
          buttonText="Contact Sales"
          link="/#contact"
        />
      </div>

      {/* --- FEATURE COMPARISON PREVIEW --- */}
      <section className="mt-24 max-w-4xl mx-auto px-6 bg-white p-12 rounded-[3rem] border border-slate-200 shadow-sm">
        <h3 className="text-2xl font-black mb-8 text-center">Included in all plans</h3>
        <div className="grid md:grid-cols-2 gap-8">
           <IncludedItem icon={<ShieldCheck className="text-emerald-500"/>} title="Data Encryption" desc="AES-256 encryption for all transaction and supplier data." />
           <IncludedItem icon={<Zap className="text-blue-500"/>} title="Instant Sync" desc="Real-time updates across all devices via our global API." />
           <IncludedItem icon={<Building2 className="text-indigo-500"/>} title="Multi-Currency" desc="Support for USD, PHP, and global localization." />
           <IncludedItem icon={<Cpu className="text-purple-500"/>} title="Mobile Access" desc="Full responsive control on any smartphone or tablet." />
        </div>
      </section>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function PriceCard({ tier, price, desc, features, buttonText, link, isFeatured = false }) {
  return (
    <div className={`relative p-10 rounded-[3rem] border transition-all ${
      isFeatured 
        ? 'bg-slate-900 text-white border-slate-800 shadow-2xl scale-105 z-10' 
        : 'bg-white text-slate-900 border-slate-200 shadow-sm hover:shadow-xl'
    }`}>
      {isFeatured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
          Recommended
        </div>
      )}
      
      <div className="mb-8">
        <h4 className={`text-lg font-black mb-2 ${isFeatured ? 'text-blue-400' : 'text-slate-900'}`}>{tier}</h4>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black">{price === 'Custom' ? '' : '$'}{price}</span>
          {price !== 'Custom' && <span className={`text-sm font-bold ${isFeatured ? 'text-slate-400' : 'text-slate-500'}`}>/month</span>}
        </div>
        <p className={`mt-4 text-sm font-medium leading-relaxed ${isFeatured ? 'text-slate-400' : 'text-slate-500'}`}>
          {desc}
        </p>
      </div>

      <ul className="space-y-4 mb-10">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-3 text-sm font-bold">
            <Check size={18} className={isFeatured ? 'text-blue-400' : 'text-blue-600'} />
            {f}
          </li>
        ))}
      </ul>

      <Link to={link} className={`block text-center py-4 rounded-2xl font-black transition-all ${
        isFeatured 
          ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20' 
          : 'bg-slate-900 text-white hover:bg-blue-600 shadow-lg shadow-slate-200'
      }`}>
        {buttonText}
      </Link>
    </div>
  );
}

function IncludedItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">{icon}</div>
      <div>
        <h4 className="font-bold text-slate-900">{title}</h4>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}