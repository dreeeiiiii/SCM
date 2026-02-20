import { Link } from 'react-router-dom';
import { 
  Search, BookOpen, MessageCircle, 
  LifeBuoy, FileText, Cpu, ShieldAlert,
  ArrowRight, Mail, ExternalLink
} from 'lucide-react';
import { useState } from 'react';


export default function Support() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24">
      
      {/* --- HERO SEARCH --- */}
      <header className="bg-slate-900 pt-24 pb-32 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl font-black tracking-tight mb-6">How can we help?</h1>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
            <input 
              type="text" 
              placeholder="Search for articles (e.g. 'IoT setup', 'API keys', 'adding warehouses')" 
              className="w-full pl-14 pr-6 py-5 bg-white rounded-2xl text-slate-900 font-medium outline-none shadow-2xl focus:ring-4 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
      </header>

      {/* --- TOPIC CATEGORIES --- */}
      <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SupportCategory 
            icon={<BookOpen size={28}/>}
            title="Getting Started"
            desc="The essential guide to deploying your SCM engine, from first login to team onboarding."
          />
          <SupportCategory 
            icon={<Cpu size={28}/>}
            title="IoT & Automation"
            desc="Technical specs for connecting hardware sensors and setting up auto-procurement rules."
          />
          <SupportCategory 
            icon={<ShieldAlert size={28}/>}
            title="Security & Roles"
            desc="Managing Administrator vs Operator permissions and rotating API master keys."
          />
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-black mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <FAQItem 
            question="How does the IoT sensor sync work?" 
            answer="The SCM Engine uses a RESTful heartbeat system. Every 500ms, authorized hardware sends a POST request to our transaction endpoint, which triggers an atomic database update and logs a system-signed audit trail."
          />
          <FAQItem 
            question="Can I manage multiple warehouses on the Starter plan?" 
            answer="The Starter plan is limited to one active warehouse facility. To unlock multi-location transfers and global stock heatmaps, you'll need the Professional or Enterprise tier."
          />
          <FAQItem 
            question="How do I recover a deleted category?" 
            answer="To maintain data integrity, categories cannot be 'undeleted' once purged. However, all associated stock items are moved to an 'Uncategorized' state rather than being deleted, preventing inventory loss."
          />
        </div>
      </section>

      {/* --- CONTACT SUPPORT --- */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-blue-600 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-200">
          <div>
            <h3 className="text-3xl font-black mb-2 flex items-center gap-3">
              <LifeBuoy size={32} /> Still need an expert?
            </h3>
            <p className="text-blue-100 font-medium">Our engineering team is available 24/7 for Enterprise customers.</p>
          </div>
          <div className="flex gap-4">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black hover:bg-slate-50 transition-all flex items-center gap-2">
              <MessageCircle size={20} /> Live Chat
            </button>
            <button className="bg-blue-700 text-white border border-blue-500/50 px-8 py-4 rounded-2xl font-black hover:bg-blue-800 transition-all flex items-center gap-2">
              <Mail size={20} /> Open Ticket
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function SupportCategory({ icon, title, desc }) {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group cursor-pointer">
      <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-black mb-3">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6">{desc}</p>
      <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest">
        View Guides <ArrowRight size={14} />
      </div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
      >
        <span className="font-bold text-slate-900">{question}</span>
        <div className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
          <Plus size={20} />
        </div>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-slate-500 text-sm leading-relaxed animate-in slide-in-from-top-2 duration-300">
          {answer}
        </div>
      )}
    </div>
  );
}

// Re-using Plus icon for the FAQ toggle
function Plus({ size, className }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}