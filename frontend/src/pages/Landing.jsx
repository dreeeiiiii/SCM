import { Link } from 'react-router-dom';
import { 
  ShieldCheck, BarChart3, Truck, Globe, Zap, 
  Layers, ArrowRight, Mail, MapPin, Phone, CheckCircle 
} from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      
      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 bg-slate-50/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg italic">S</span>
            </div>
            <h1 className="text-xl font-black tracking-tighter italic">SCM ENGINE</h1>
          </Link>
          
          <div className="hidden md:flex space-x-8 text-sm font-bold text-slate-500">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <Link to="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
            <Link to="/api-documentation" className="hover:text-blue-600 transition-colors">Docs</Link>
            <Link to="/support" className="hover:text-blue-600 transition-colors">Support</Link>
          </div>

          <div className="space-x-4">
            <Link to="/login" className="px-5 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">Login</Link>
            <Link to="/register" className="bg-slate-900 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold uppercase tracking-wide mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
            v1.0.0 Stable Now Live
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
            Precision Logistics for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Modern Supply Chains.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Eliminate ghost inventory and spreadsheet chaos. Track transactions, manage multi-warehouse transfers, and automate procurement in one unified engine.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/register" className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/20 hover:scale-105 hover:bg-blue-700 transition-all group">
              Deploy Your Engine <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
            <a href="#contact" className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all">
              Talk to Sales
            </a>
          </div>
        </div>
        
        {/* Background Decorative Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </header>

      {/* --- TRUST STATS --- */}
      <div className="bg-slate-900 py-12 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <StatItem number="99.9%" label="Inventory Accuracy" />
          <StatItem number="$2B+" label="Assets Tracked" />
          <StatItem number="500+" label="Active Warehouses" />
          <StatItem number="24/7" label="Real-time Sync" />
        </div>
      </div>

      {/* --- FEATURES GRID --- */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-black mb-4">Complete Operational Control</h3>
          <p className="text-slate-500 max-w-2xl mx-auto">
            From procurement to fulfillment, our engine handles the heavy lifting so you can focus on expansion.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<BarChart3 className="text-white" size={24}/>} 
            color="bg-blue-600"
            title="Real-time Analytics" 
            desc="Live dashboards tracking Total Inventory Value, Low Stock Alerts, and movement trends." 
          />
          <FeatureCard 
            icon={<Truck className="text-white" size={24}/>} 
            color="bg-indigo-600"
            title="Smart Procurement" 
            desc="Automated Purchase Orders triggered by low stock levels. Manage suppliers and lead times." 
          />
          <FeatureCard 
            icon={<ShieldCheck className="text-white" size={24}/>} 
            color="bg-emerald-600"
            title="Secure Warehousing" 
            desc="Multi-location support with atomic transfer logic. Prevent data loss during stock moves." 
          />
          <FeatureCard 
            icon={<Globe className="text-white" size={24}/>} 
            color="bg-purple-600"
            title="Global Connectivity" 
            desc="Access your inventory data from anywhere. Cloud-native architecture built for scale." 
          />
          <FeatureCard 
            icon={<Zap className="text-white" size={24}/>} 
            color="bg-amber-500"
            title="Instant Audit Trails" 
            desc="Every transaction is logged. Know exactly who moved stock, when, and why." 
          />
          <FeatureCard 
            icon={<Layers className="text-white" size={24}/>} 
            color="bg-rose-500"
            title="Role-Based Access" 
            desc="Granular permissions for Administrators vs Operators. Secure your data hierarchy." 
          />
        </div>
      </section>

      {/* --- CONTACT SECTION (INTEGRATED) --- */}
      <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-black mb-6">Ready to scale your operations?</h3>
              <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                Contact our enterprise team for a custom demo or a tailored deployment strategy for your warehouse network.
              </p>
              
              <div className="space-y-6">
                <ContactInfoItem icon={<MapPin size={24}/>} title="Headquarters" detail="123 Logistics Way, Tech Park, Silicon Valley, CA" />
                <ContactInfoItem icon={<Mail size={24}/>} title="Email Us" detail="enterprise@scm-engine.com" />
                <ContactInfoItem icon={<Phone size={24}/>} title="Call Us" detail="+1 (888) SCM-TECH" />
              </div>
            </div>

            <div className="bg-white text-slate-900 p-8 rounded-3xl shadow-2xl">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="text" placeholder="Last Name" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <input type="email" placeholder="Work Email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500" />
                <textarea rows="3" placeholder="How can we help?" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                <button type="button" className="w-full bg-blue-600 text-white font-black py-4 rounded-xl hover:bg-blue-700 transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 text-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white font-black italic mb-4">SCM ENGINE</h4>
            <p className="mb-4">The new standard for modern logistics and inventory control.</p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"><Globe size={16}/></a>
              <a href="mailto:support@scm-engine.com" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"><Mail size={16}/></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Product</h4>
            <ul className="space-y-2">
              <li className="hover:text-white"><a href="#features">Features</a></li>
              <li className="hover:text-white"><Link to="/pricing">Pricing</Link></li>
              <li className="hover:text-white"><Link to="/api-documentation">API Documentation</Link></li>
              <li className="hover:text-white"><Link to="/releases">Releases</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              <li className="hover:text-white"><Link to="/support">Help Center</Link></li>
              <li className="hover:text-white"><a href="#contact">Contact Sales</a></li>
              <li className="hover:text-white"><Link to="/verify">Account Verification</Link></li>
              <li className="hover:text-white"><Link to="/login">Operator Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="mb-4 text-xs">Subscribe to our engineering blog.</p>
            <div className="flex gap-2">
              <input type="text" placeholder="Email" className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 w-full outline-none focus:border-blue-600" />
              <button className="bg-blue-600 text-white px-3 py-2 rounded-lg font-bold hover:bg-blue-700">Go</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-900 text-center text-xs">
          © 2026 SCM Engine Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---
function FeatureCard({ icon, color, title, desc }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group text-left">
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-slate-200 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

function ContactInfoItem({ icon, title, detail }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-slate-800 rounded-lg text-blue-400">{icon}</div>
      <div>
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="text-slate-400">{detail}</p>
      </div>
    </div>
  );
}

function StatItem({ number, label }) {
  return (
    <div>
      <div className="text-4xl md:text-5xl font-black text-white mb-2">{number}</div>
      <div className="text-blue-400 font-bold uppercase tracking-widest text-xs">{label}</div>
    </div>
  );
}