import { useState } from 'react';
import { 
  Code2, Terminal, Cpu, Lock, 
  ChevronRight, Copy, Check, Globe,
  Database, Zap
} from 'lucide-react';

export default function APIDocumentation() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-24">
      
      {/* --- HEADER --- */}
      <header className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-4">
              <Code2 size={16} /> Developer Portal
            </div>
            <h1 className="text-5xl font-black tracking-tight mb-6">Build on the Engine.</h1>
            <p className="text-slate-500 text-lg font-medium">
              Integrate custom sensors, mobile scanners, and legacy ERPs with our RESTful 
              API. Designed for low-latency industrial communication.
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl w-full max-w-md border border-slate-800">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            </div>
            <code className="text-blue-400 font-mono text-sm block">
              GET /api/v1/inventory/status/
            </code>
            <code className="text-slate-500 font-mono text-xs block mt-2">
              {"{ status: 'online', latency: '42ms' }"}
            </code>
          </div>
        </div>
      </header>

      {/* --- CONTENT LAYOUT --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16">
        
        {/* SIDE NAV */}
        <nav className="lg:col-span-3 space-y-8 sticky top-24 h-fit">
          <DocSection title="Introduction" links={['Overview', 'Authentication', 'Rate Limits']} />
          <DocSection title="Inventory" links={['List Products', 'Stock Adjustments', 'Batch Tracking']} />
          <DocSection title="IoT Gateway" links={['Heartbeat Protocol', 'Sensor Logs']} />
          <DocSection title="Webhooks" links={['Low Stock Alert', 'Order Received']} />
        </nav>

        {/* MAIN DOCS */}
        <main className="lg:col-span-9 space-y-20">
          
          {/* Section: Auth */}
          <section id="authentication">
            <h2 className="text-3xl font-black mb-6">Authentication</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Our API uses **JWT (JSON Web Tokens)** for secure access. All requests must include 
              your Master API Key in the header. Do not share your keys in client-side code.
            </p>
            <div className="bg-slate-900 rounded-2xl p-6 relative group">
              <button 
                onClick={() => copyToClipboard('Authorization: Bearer <YOUR_TOKEN>')}
                className="absolute right-4 top-4 text-slate-500 hover:text-white transition-colors"
              >
                {copied ? <Check size={18} className="text-emerald-500"/> : <Copy size={18} />}
              </button>
              <pre className="text-blue-300 font-mono text-sm overflow-x-auto">
                <code>{`curl -X GET "https://api.scm-engine.com/v1/me/" \\
     -H "Authorization: Bearer YOUR_MASTER_KEY"`}</code>
              </pre>
            </div>
          </section>

          {/* Section: IoT Heartbeat */}
          <section id="iot-heartbeat">
            <h2 className="text-3xl font-black mb-6">IoT Heartbeat Protocol</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              For hardware sensors, use the heartbeat endpoint to push real-time stock detections. 
              This updates the <span className="font-bold text-slate-900">StockItem</span> model and 
              automatically generates an audit log entry.
            </p>

            

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div className="space-y-4">
                <h4 className="font-bold uppercase text-[10px] tracking-widest text-slate-400">Endpoint</h4>
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-black">POST</span>
                  <code className="text-sm font-bold">/v1/transactions/iot-sync/</code>
                </div>
                <h4 className="font-bold uppercase text-[10px] tracking-widest text-slate-400 mt-6">Payload</h4>
                <div className="bg-white border border-slate-200 p-4 rounded-xl text-xs font-mono">
                  <pre>{`{
  "sensor_id": "SN-9021",
  "product_sku": "CPU-INT-001",
  "change_amount": -1,
  "warehouse_id": 4
}`}</pre>
                </div>
              </div>
              <div className="bg-slate-100 p-8 rounded-[2.5rem] border border-slate-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Zap size={20} className="text-amber-500" />
                  </div>
                  <h4 className="font-bold">Real-time Logic</h4>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">
                  When this request hits the engine, the system performs an atomic update to 
                  ensure data consistency. If the SKU is missing, it returns a 404 error 
                  to the sensor immediately.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Webhooks */}
          <section id="webhooks">
            <h2 className="text-3xl font-black mb-6 text-indigo-600">Webhooks</h2>
            <div className="p-8 bg-indigo-50 border border-indigo-100 rounded-[2.5rem] flex gap-6">
               <div className="mt-1 text-indigo-600"><Globe size={24}/></div>
               <div>
                 <h4 className="font-bold text-lg mb-2">Passive Subscriptions</h4>
                 <p className="text-indigo-900/60 text-sm leading-relaxed">
                    Subscribe to events like `STOCK_CRITICAL` or `PURCHASE_ORDER_RECEIVED`. 
                    We will send a JSON payload to your destination URL as soon as the event 
                    is committed to the database.
                 </p>
               </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function DocSection({ title, links }) {
  return (
    <div>
      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">{title}</h4>
      <ul className="space-y-3">
        {links.map(link => (
          <li key={link}>
            <a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-sm font-bold text-slate-600 hover:text-blue-600 flex items-center justify-between group">
              {link}
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}