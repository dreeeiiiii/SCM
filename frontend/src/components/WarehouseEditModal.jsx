import { useState } from 'react';
import api from '../services/api';
import { X } from 'lucide-react';

export default function WarehouseEditModal({ warehouse, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: warehouse ? warehouse.name : '',
    location_code: warehouse ? warehouse.location_code : ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (warehouse && warehouse.id) {
        await api.patch(`warehouses/${warehouse.id}/`, formData);
      } else {
        await api.post('warehouses/', formData);
      }
      onSave();
      onClose();
    } catch {
      alert("Failed to save warehouse.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{warehouse ? 'Edit Warehouse' : 'Add New Warehouse'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Warehouse Name</label>
              <input type="text" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Location Code</label>
                <input type="text" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    value={formData.location_code} onChange={e => setFormData({...formData, location_code: e.target.value})} />
            </div>
          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors mt-4">
            {warehouse ? 'Save Changes' : 'Create Warehouse'}
          </button>
        </form>
      </div>
    </div>
  );
}
