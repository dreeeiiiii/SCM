import { useEffect, useState } from 'react';
import api from '../services/api';
import AIChatSidebar from '../components/AIChatSidebar'; // Ensure this path matches your file structure
import { 
  BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { 
  AlertTriangle, DollarSign, Package, TrendingUp, FileText, Zap, Cpu, CheckCircle, Bot, MessageSquare 
} from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAIOpen, setIsAIOpen] = useState(false); // Controls the AI Sidebar

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const response = await api.get('dashboard/summary/');
        setStats(response.data);
        setError(null);
      } catch {
        setError('Failed to load dashboard analytics. The backend might be offline.');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div className="p-10 animate-pulse text-slate-400 font-bold italic uppercase tracking-widest text-center">Waking up SCM Intelligence...</div>;
  if (error) return <div className="p-10 text-center text-red-600 bg-red-50 rounded-2xl font-bold">{error}</div>;
  if (!stats) return <div className="p-10 text-center text-slate-500 font-bold">No dashboard data available.</div>;

  const inventoryTrend = stats.trends.inventory_value_percent;
  const isInventoryTrendUp = inventoryTrend >= 0;

  return (
    <div className="space-y-8 pb-10 relative">
      
      {/* --- GLOBAL STATUS BAR --- */}
      <div className="bg-slate-900 rounded-[2rem] p-4 flex flex-wrap items-center justify-between gap-4 shadow-2xl border border-slate-800">
        <div className="flex items-center gap-3 px-4">
          <div className="bg-blue-500/20 p-2 rounded-xl">
            <Cpu className="text-blue-400 animate-pulse" size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Global Network Status</p>
            <p className={`text-sm font-bold text-white uppercase ${stats.system_health[0].value !== 'Active' && 'text-amber-400'}`}>
                {stats.system_health[0].value}
            </p>
          </div>
        </div>

        <div className="flex gap-8 px-6 border-l border-slate-800">
          {stats.system_health.map(stat => (
              <HealthStat key={stat.label} label={stat.label} value={stat.value} color={stat.value === 'Active' ? 'text-emerald-400' : 'text-amber-400'}/>
          ))}
        </div>

        {/* AI QUICK ACCESS BUTTON */}
        <button 
          onClick={() => setIsAIOpen(true)}
          className="ml-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95"
        >
          <Bot size={18} />
          Ask Assistant
        </button>
      </div>

      {/* --- COMMAND CENTER HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Command Center</h1>
          <p className="text-slate-500 font-medium">Predictive analytics and automated workflows.</p>
        </div>
      </div>

      {/* --- KPI CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Inventory Value"
          value={`${(stats.inventory_value / 1000).toFixed(1)}k`}
          icon={<DollarSign size={24} className="text-emerald-600" />}
          trend={`${inventoryTrend > 0 ? '+' : ''}${inventoryTrend}%`}
          trendUp={isInventoryTrendUp}
          color="bg-emerald-50"
        />
        <PredictiveLowStock items={stats.low_stock_items} />
        <KpiCard 
          title="Efficiency Velocity"
          value={`${stats.efficiency_metrics.velocity}%`}
          icon={<Zap size={24} className="text-amber-500" />}
          trend="Last 30 days"
          trendUp={true}
          color="bg-amber-50"
        />
        <KpiCard 
          title="Warehouses"
          value={stats.active_warehouses}
          icon={<Package size={24} className="text-blue-600" />}
          trend="Global Sync"
          trendUp={true}
          color="bg-blue-50"
        />
      </div>

      {/* --- CHARTS & APPROVALS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* RECENT MOVEMENTS BAR CHART */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2 mb-8">
            <TrendingUp size={20} className="text-blue-500"/> Recent Movements
          </h3>
          <div className="h-72 w-full">
            {stats.recent_transactions.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.recent_transactions}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="product" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis hide />
                        <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} />
                        <Bar dataKey="change_amount" radius={[10, 10, 0, 0]}>
                        {stats.recent_transactions.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.change_amount > 0 ? '#10b981' : '#f43f5e'} />
                        ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-full text-slate-400 font-bold">No Recent Activity</div>
            )}
          </div>
        </div>

        {/* PENDING APPROVALS LIST */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-6 flex items-center gap-2">
            <FileText size={20} className="text-purple-500"/> Approvals
          </h3>
          <div className="space-y-4">
            {stats.pending_approvals.length > 0 ? stats.pending_approvals.map(po => (
              <div key={po.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-purple-200 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black bg-white px-2 py-1 rounded-lg border border-slate-200 text-slate-500">{po.id}</span>
                  <span className="text-xs font-bold text-slate-400">{po.date}</span>
                </div>
                <p className="font-bold text-slate-900 mb-1">{po.supplier}</p>
                <p className="text-lg font-black text-purple-600 mb-4">${po.total.toLocaleString()}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-white text-slate-900 border border-slate-200 py-2 rounded-xl text-xs font-bold hover:bg-slate-100">Review</button>
                  <button className="bg-slate-900 text-white py-2 rounded-xl text-xs font-bold hover:bg-emerald-600 transition-colors">Approve</button>
                </div>
              </div>
            )) : <p className="text-sm text-slate-400 text-center py-8">No pending approvals.</p>}
          </div>
        </div>
      </div>

      {/* --- AI ASSISTANT SIDEBAR --- */}
      <AIChatSidebar isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />

      {/* FLOATING ACTION BUTTON */}
      {!isAIOpen && (
        <button 
          onClick={() => setIsAIOpen(true)}
          className="fixed bottom-8 right-8 bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all z-40 border border-slate-700 animate-bounce"
        >
          <MessageSquare size={24} />
        </button>
      )}
    </div>
  );
}

// --- HELPER COMPONENTS ---

function HealthStat({ label, value, color }) {
  return (
    <div>
      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
      <p className={`text-xl font-black ${color}`}>{value}</p>
    </div>
  );
}

function PredictiveLowStock({ items }) {
  if (!items || items.length === 0) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex justify-between mb-4 items-center">
                <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600"><CheckCircle size={24} /></div>
                <p className="text-xl font-black text-emerald-600">Stock Healthy</p>
            </div>
            <p className="text-sm text-slate-500 text-center">No items are currently below their reorder level.</p>
        </div>
    );
  }
  return (
    <div className="bg-white p-6 rounded-3xl border border-rose-200 ring-4 ring-rose-50 shadow-sm relative overflow-hidden">
      <div className="flex justify-between mb-4">
        <div className="p-3 bg-rose-50 rounded-2xl text-rose-600"><AlertTriangle size={24} /></div>
        <div className="text-right">
          <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest leading-none">Predictive Alert</p>
          <p className="text-xl font-black text-rose-600">{items.length} Depleting</p>
        </div>
      </div>
      <div className="space-y-3">
        {items.slice(0, 2).map(item => (
          <div key={item.name} className="flex justify-between items-center bg-rose-50/50 p-2 rounded-xl border border-rose-100">
            <span className="text-xs font-bold text-slate-700 truncate w-24">{item.name}</span>
            <span className="text-[10px] font-black bg-rose-600 text-white px-2 py-0.5 rounded-md">
              {item.remaining} UNITS LEFT
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function KpiCard({ title, value, unit, icon, trend, trendUp, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${color}`}>{icon}</div>
      </div>
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
      <div className="flex items-baseline gap-1 mb-3">
        <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{value}</h3>
        {unit && <span className="text-xs font-bold text-slate-400">{unit}</span>}
      </div>
      <div className={`inline-flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        <TrendingUp size={12} className={!trendUp ? 'transform rotate-180' : ''} /> {trend}
      </div>
    </div>
  );
}