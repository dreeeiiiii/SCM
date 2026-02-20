import { useState, useEffect } from 'react';
import api from '../services/api';
import { X } from 'lucide-react';

export default function StockAdjustmentModal({ isOpen, onClose, onRefresh }) {
  const [formData, setFormData] = useState({ product: '', warehouse: '', change_amount: 0, transaction_type: 'In' });
  const [options, setOptions] = useState({ products: [], warehouses: [] });

  useEffect(() => {
    if (isOpen) {
      Promise.all([api.get('products/'), api.get('warehouses/')]).then(([p, w]) => {
        setOptions({ products: p.data, warehouses: w.data });
      });
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('stock-transactions/', formData);
      onRefresh(); // Refresh the dashboard/inventory data
      onClose();   // Close the modal
    } catch {
      alert("Adjustment failed.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Quick Stock Adjustment</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Product</label>
            <select required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              onChange={e => setFormData({...formData, product: e.target.value})}>
              <option value="">Select Product</option>
              {options.products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Warehouse</label>
              <select required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                onChange={e => setFormData({...formData, warehouse: e.target.value})}>
                <option value="">Select Warehouse</option>
                {options.warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Quantity Change</label>
              <input type="number" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                placeholder="e.g. 10 or -5" onChange={e => setFormData({...formData, change_amount: e.target.value})} />
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors mt-4">
            Confirm Adjustment
          </button>
        </form>
      </div>
    </div>
  );
}