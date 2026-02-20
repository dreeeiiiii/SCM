import { Link } from 'react-router-dom';
import { 
  Rocket, Bug, Zap, Shield, 
  ChevronRight, Calendar, Package,
  Cpu, GitBranch, ArrowLeft
} from 'lucide-react';

export default function Releases() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24">
      
      {/* --- HEADER --- */}
      <header className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">
            <GitBranch size={14} /> Version History
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-4">Engine Updates</h1>
          <p className="text-slate-500 text-lg font-medium">
            Track the evolution of the SCM Engine. From core logistics to IoT automation.
          </p>
        </div>
      </header>

      {/* --- RELEASE TIMELINE --- */}
      <div className="max-w-4xl mx-auto px-6 mt-16 space-y-12">
        
        {/* v1.0.0 Stable */}
        <ReleaseEntry 
          version="v1.0.0"
          title="The Command Center Launch"
          date="February 19, 2026"
          tag="Stable"
          tagColor="bg-emerald-50 text-emerald-700 border-emerald-100"
          summary="The official stable release of the SCM Engine. This version introduces the full Command Center, multi-warehouse support, and the IoT Heartbeat protocol."
          changes={[
            { type: 'feature', text: 'Live Dashboard with Inventory Value trends and Efficiency Velocity.' },
            { type: 'feature', text: 'IoT Gateway: RESTful heartbeats for hardware sensor synchronization.' },
            { type: 'security', text: 'Role-Based Access Control (RBAC) for Admin vs. Operator roles.' },
            { type: 'feature', text: 'Automated Audit Trail: Immutable logging for every stock movement.' }
          ]}
        />

        {/* v0.9.5 Beta */}
        <ReleaseEntry 
          version="v0.9.5"
          title="Procurement & Supplier Intelligence"
          date="February 10, 2026"
          tag="Beta"
          tagColor="bg-blue-50 text-blue-700 border-blue-100"
          summary="Expanded the engine's reach into the procurement layer, connecting suppliers directly to inventory levels."
          changes={[
            { type: 'feature', text: 'Purchase Order System: Automated reorder detection and PO generation.' },
            { type: 'feature', text: 'Supplier Performance: Star ratings based on lead times and reliability.' },
            { type: 'bugfix', text: 'Resolved latency issues during high-volume inventory transfers.' }
          ]}
        />

        {/* v0.8.0 Alpha */}
        <ReleaseEntry 
          version="v0.8.0"
          title="Core Engine Foundation"
          date="January 26, 2026"
          tag="Alpha"
          tagColor="bg-slate-100 text-slate-600 border-slate-200"
          summary="The initial architecture of the SCM Engine, focusing on SKU management and basic warehouse mapping."
          changes={[
            { type: 'feature', text: 'Initial Product & Warehouse model deployment.' },
            { type: 'security', text: 'JWT-based authentication system integrated with Resend email verification.' },
            { type: 'feature', text: 'Category management system for inventory organization.' }
          ]}
        />

      </div>

      {/* --- BACK TO HOME --- */}
      <div className="text-center mt-20">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-all">
          <ArrowLeft size={18} /> Return to Landing Page
        </Link>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function ReleaseEntry({ version, title, date, tag, tagColor, summary, changes }) {
  return (
    <div className="relative pl-8 md:pl-0">
      {/* Timeline Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 md:left-1/2 md:-translate-x-1/2"></div>
      
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        {/* Left Side: Meta info */}
        <div className="md:text-right">
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-widest mb-3 ${tagColor}`}>
            {tag}
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-1">{version}</h2>
          <div className="flex items-center gap-2 text-slate-400 text-sm font-bold md:justify-end">
            <Calendar size={14} /> {date}
          </div>
        </div>

        {/* Right Side: Content info */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-all">
          <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">{summary}</p>
          
          <ul className="space-y-4">
            {changes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <ChangeBadge type={item.type} />
                <span className="text-xs font-medium text-slate-700 leading-tight">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Timeline Dot */}
        <div className="absolute left-[-5px] top-2 w-3 h-3 bg-blue-600 rounded-full ring-4 ring-white md:left-1/2 md:-translate-x-1/2"></div>
      </div>
    </div>
  );
}

function ChangeBadge({ type }) {
  const styles = {
    feature: 'bg-blue-100 text-blue-600',
    bugfix: 'bg-rose-100 text-rose-600',
    security: 'bg-emerald-100 text-emerald-600'
  };
  
  const icons = {
    feature: <Zap size={10} />,
    bugfix: <Bug size={10} />,
    security: <Shield size={10} />
  };

  return (
    <span className={`flex-none mt-0.5 w-5 h-5 rounded-md flex items-center justify-center ${styles[type]}`}>
      {icons[type]}
    </span>
  );
}