import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { 
  FileText, CheckCircle, Clock, Plus, Filter, 
  Search, Package, Truck, XCircle
} from 'lucide-react';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        search: searchTerm,
        status: filter === 'All' ? '' : filter.toUpperCase(),
      };
      const response = await api.get('purchase-orders/', { params });
      setOrders(response.data);
      setError(null);
    } catch {
      setError('Failed to fetch orders.');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchOrders();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchOrders]);

  const updateOrderStatus = async (orderId, newStatus) => {
    // Optimistic UI update
    const originalOrders = [...orders];
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);

    try {
      await api.patch(`purchase-orders/${orderId}/`, { status: newStatus });
      // Optionally re-fetch to confirm, but optimistic is faster
      // fetchOrders(); 
    } catch {
      alert(`Error updating order. Reverting changes.`);
      setOrders(originalOrders); // Revert on failure
    }
  };

  const handleReceive = (orderId) => {
    updateOrderStatus(orderId, 'RECEIVED');
  };
  
  const handleCancel = (orderId) => {
    if (window.confirm('Are you sure you want to cancel this purchase order?')) {
        updateOrderStatus(orderId, 'CANCELLED');
    }
  };

  const pendingCount = orders.filter(o => o.status === 'PENDING').length;
  const pendingValue = orders.filter(o => o.status === 'PENDING').reduce((acc, curr) => acc + parseFloat(curr.total_cost), 0);
  
  return (
    <div className="space-y-8 pb-20">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Procurement</h1>
          <p className="text-slate-500 font-medium">Manage supplier orders and inbound shipments.</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-slate-300/50">
          <Plus size={18} /> Create Purchase Order
        </button>
      </div>

      {/* --- STATS SUMMARY --- */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-8 items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Truck size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Inbound Orders</p>
            <p className="text-2xl font-black text-slate-900">{pendingCount} <span className="text-sm font-medium text-slate-500">Pending</span></p>
          </div>
        </div>
        <div className="h-10 w-px bg-slate-100 hidden md:block"></div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Committed Spend</p>
            <p className="text-2xl font-black text-slate-900">${pendingValue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* --- TABS & FILTERS --- */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center border-b border-slate-200 pb-1">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'DRAFT', 'PENDING', 'RECEIVED', 'CANCELLED'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 text-sm font-bold rounded-t-lg transition-colors border-b-2 capitalize ${
                filter === status 
                  ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              {status.toLowerCase()}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-64 mb-2 md:mb-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search PO # or Supplier..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* --- ORDERS LIST --- */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-bold animate-pulse">Loading orders...</div>
      ) : error ? (
         <div className="text-center py-20 bg-red-50 text-red-600 rounded-2xl font-bold">{error}</div>
      ) : orders.length === 0 ? (
         <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
           <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
             <FileText size={32} />
           </div>
           <p className="text-slate-500 font-bold">No orders found.</p>
         </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${getStatusColor(order.status, 'bg')}`}></div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pl-2">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{order.order_number}</span>
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                      <Clock size={12} /> {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-1">{order.supplier_name}</h3>
                  <div className="flex gap-2 text-sm text-slate-500">
                    <Package size={16} className="text-slate-400" />
                    <span>
                      {order.items.map(i => `${i.quantity}x ${i.product.name}`).join(', ')}
                    </span>
                  </div>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-1 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-slate-100 pt-4 md:pt-0">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1 ${getStatusColor(order.status, 'badge')}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                  <div className="text-right">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total</p>
                    <p className="text-xl font-black text-slate-900">${parseFloat(order.total_cost).toLocaleString()}</p>
                  </div>
                </div>
              </div>
              {order.status === 'PENDING' && (
                <div className="mt-6 pl-2 pt-4 border-t border-slate-50 flex justify-end gap-3">
                  <button onClick={() => handleCancel(order.id)} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    Cancel Order
                  </button>
                  <button 
                    onClick={() => handleReceive(order.id)}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                  >
                    <CheckCircle size={16} /> Mark as Received
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- HELPER FUNCTIONS ---

function getStatusColor(status, type) {
  const map = {
    'RECEIVED': { bg: 'bg-green-500', badge: 'bg-green-100 text-green-700 border border-green-200' },
    'PENDING': { bg: 'bg-blue-500', badge: 'bg-blue-100 text-blue-700 border border-blue-200' },
    'DRAFT': { bg: 'bg-slate-400', badge: 'bg-slate-100 text-slate-600 border border-slate-200' },
    'CANCELLED': { bg: 'bg-red-500', badge: 'bg-red-100 text-red-700 border border-red-200' },
  };
  return map[status]?.[type] || map['DRAFT'][type];
}

function getStatusIcon(status) {
  switch (status) {
    case 'RECEIVED': return <CheckCircle size={12} />;
    case 'PENDING': return <Clock size={12} />;
    case 'CANCELLED': return <XCircle size={12} />;
    default: return <FileText size={12} />;
  }
}