import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { 
  History, ArrowUpRight, ArrowDownRight, Search, 
  User, FileText, Download, Cpu, MapPin, Activity 
} from 'lucide-react';

export default function Transactions() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filtering and Search State
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    date: ''
  });

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        search: filters.search,
        transaction_type: filters.type,
        timestamp__date: filters.date || '',
      };
      const response = await api.get('stock-transactions/', { params });
      setLogs(response.data);
      setError(null);
    } catch {
      setError('Failed to fetch transaction logs.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTransactions();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchTransactions]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Audit Log</h1>
          <p className="text-slate-500 font-medium">History of stock movements and IoT sensor detections.</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg">
            <Activity size={18} /> Live Monitor
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors">
            <Download size={18} /> Export
          </button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search by Product, User, or ID..." name="search"
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={filters.search} onChange={handleFilterChange} />
        </div>
        <div className="flex gap-2">
            <select name="type" onChange={handleFilterChange} value={filters.type} className="bg-slate-50 border-none rounded-lg text-sm px-4 py-2 outline-none font-bold text-slate-600">
                <option value="">All Types</option>
                <option value="INBOUND">Inbound</option>
                <option value="OUTBOUND">Outbound</option>
                <option value="ADJUSTMENT">Adjustment</option>
                <option value="AUTOMATED">Automated</option>
            </select>
            <input type="date" name="date" onChange={handleFilterChange} value={filters.date} className="pl-4 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm outline-none text-slate-500 font-bold" />
        </div>
      </div>

      {/* TABLE & LOADING/ERROR STATES */}
      {loading ? (
        <div className="p-10 text-center animate-pulse text-slate-400 font-bold">LOADING AUDIT LOG...</div>
      ) : error ? (
        <div className="p-10 text-center text-red-600 bg-red-50 rounded-2xl font-bold">{error}</div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction / Time</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Qty</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Entity / Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {logs.map(log => (
                  <tr key={log.transaction_id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-mono text-blue-600 font-bold text-xs">{log.transaction_id.substring(0, 8)}...</div>
                      <div className="text-[10px] text-slate-400 font-bold mt-1">{new Date(log.timestamp).toLocaleString()}</div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <Badge type={log.transaction_type} />
                    </td>
                    
                    <td className={`px-6 py-4 text-right font-black text-base ${log.change_amount > 0 ? 'text-emerald-600' : 'text-slate-700'}`}>
                      {log.change_amount > 0 ? '+' : ''}{log.change_amount}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                          <MapPin size={14} className="text-slate-300" />
                          {log.warehouse.name}
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-900 font-bold">
                        {log.is_iot ? <Cpu size={14} className="text-blue-500 animate-pulse" /> : <User size={14} className="text-slate-400"/>} 
                        {log.user ? log.user.username : 'System'}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 italic">{log.reason}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Badge Component ---
function Badge({ type }) {
  const styles = {
    'INBOUND': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'OUTBOUND': 'bg-rose-50 text-rose-700 border-rose-100',
    'ADJUSTMENT': 'bg-amber-50 text-amber-700 border-amber-100',
    'AUTOMATED': 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-100',
  };
  
  const icons = {
    'INBOUND': <ArrowUpRight size={14} />,
    'OUTBOUND': <ArrowDownRight size={14} />,
    'ADJUSTMENT': <FileText size={14} />,
    'AUTOMATED': <Cpu size={14} />,
  };

  const formattedType = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-tighter ${styles[type] || 'bg-slate-50 text-slate-700 border-slate-200'}`}>
      {icons[type]} {formattedType}
    </span>
  );    
}