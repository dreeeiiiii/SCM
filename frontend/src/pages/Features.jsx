import { Link } from 'react-router-dom';
import { 
  Cpu, Database, Shield, Zap, Search, 
  BarChart3, Truck, Layers, Fingerprint, 
  ArrowRight, Box, Warehouse, RefreshCcw
} from 'lucide-react';

export default function Features() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* --- MINI HEADER --- */}
      <header className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-black tracking-tight mb-4">
            Engineered for <span className="text-blue-600">Total Transparency.</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
            Explore the deep-stack features that power our Supply Chain Management Engine. 
            Built on Django Rest Framework and React for industrial-grade reliability.
          </p>
        </div>
      </header>

      {/* --- TECHNICAL BENTO GRID --- */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Feature 1: IoT Integration (Large) */}
          <div className="md:col-span-8 bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-500/20">
                <Cpu size={32} className="animate-pulse" />
              </div>
              <h2 className="text-3xl font-black mb-4">Active IoT Monitoring</h2>
              <p className="text-slate-400 max-w-md leading-relaxed">
                Connect physical sensors to your digital inventory. Our engine supports real-time 
                heartbeats from warehouse sensors, tracking every movement without human intervention.
              </p>
              <ul className="mt-8 space-y-3 text-sm font-bold text-blue-400">
                <li className="flex items-center gap-2 italic"> <Zap size={16}/> Automated Transaction Logging</li>
                <li className="flex items-center gap-2 italic"> <RefreshCcw size={16}/> 500ms Global Sync Latency</li>
              </ul>
            </div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none group-hover:from-blue-600/20 transition-all"></div>
          </div>

          {/* Feature 2: Audit Logs (Small) */}
          <div className="md:col-span-4 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <Fingerprint size={28} />
            </div>
            <h2 className="text-2xl font-black mb-4">Immutable Audit Trail</h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Every stock movement is recorded with a unique Transaction ID, timestamp, and user signature. 
              Complete accountability for every SKU in your network.
            </p>
          </div>

          {/* Feature 3: Multi-Warehouse (Small) */}
          <div className="md:col-span-4 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
              <Warehouse size={28} />
            </div>
            <h2 className="text-2xl font-black mb-4">Global Facility Network</h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Manage an unlimited number of warehouses. Track stock levels by facility, location code, and regional value.
            </p>
          </div>

          {/* Feature 4: Smart Procurement (Large) */}
          <div className="md:col-span-8 bg-blue-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
             <div className="relative z-10 flex flex-col md:flex-row gap-10">
                <div className="flex-1">
                  <h2 className="text-3xl font-black mb-4 text-white">Automated Procurement</h2>
                  <p className="text-blue-100 leading-relaxed">
                    Our "Low Stock Detection" algorithm automatically flags items for reorder. 
                    Generate Purchase Orders, send them to suppliers, and track delivery windows in one flow.
                  </p>
                  <div className="mt-8 flex gap-4">
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold border border-white/20 uppercase tracking-widest">Lead Time Analysis</div>
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold border border-white/20 uppercase tracking-widest">Supplier Ratings</div>
                  </div>
                </div>
                <div className="flex-none flex items-center justify-center">
                   <div className="w-40 h-40 bg-white/20 rounded-full flex items-center justify-center outline outline-offset-8 outline-white/10">
                      <Truck size={64} className="text-white" />
                   </div>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* --- DEEP DIVE SECTION --- */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h3 className="text-4xl font-black mb-8 leading-tight">Built for the <br/> Enterprise Developer.</h3>
              <div className="space-y-8">
                <TechSpec icon={<Database />} title="PostgreSQL Data Safety" desc="Atomic transactions ensure stock levels never go into negative values during high-volume transfers." />
                <TechSpec icon={<Shield />} title="RBAC Permissions" desc="Granular controls for Warehouse Managers, Operators, and View-Only partners." />
                <TechSpec icon={<Layers />} title="Batch & Expiry Tracking" desc="First-In-First-Out (FIFO) logic integrated into every stock deduction." />
              </div>
            </div>
            <div className="bg-slate-800 p-8 rounded-[3rem] border border-slate-700 shadow-inner">
               <div className="space-y-4">
                  <div className="h-2 w-1/3 bg-blue-500 rounded-full"></div>
                  <div className="h-4 w-full bg-slate-700 rounded-lg"></div>
                  <div className="h-4 w-full bg-slate-700 rounded-lg"></div>
                  <div className="h-4 w-2/3 bg-slate-700 rounded-lg"></div>
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="h-20 bg-slate-700 rounded-2xl"></div>
                    <div className="h-20 bg-slate-700 rounded-2xl"></div>
                    <div className="h-20 bg-slate-700 rounded-2xl"></div>
                  </div>
                  <p className="text-slate-500 text-[10px] font-mono mt-4 uppercase">System Architecture Visualized</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-20 text-center bg-white">
        <h2 className="text-3xl font-black mb-8">Ready to deploy?</h2>
        <div className="flex justify-center gap-4">
          <Link to="/register" className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-blue-100">
            Start Free Trial
          </Link>
          <Link to="/" className="bg-slate-100 text-slate-600 px-10 py-4 rounded-2xl font-black hover:bg-slate-200 transition-all">
            Back to Home
          </Link>
        </div>
      </section>

    </div>
  );
}

// --- SUB-COMPONENTS ---

function TechSpec({ icon, title, desc }) {
  return (
    <div className="flex gap-4 group">
      <div className="p-3 bg-slate-800 text-blue-500 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-lg mb-1">{title}</h4>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}