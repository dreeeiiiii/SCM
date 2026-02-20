import { useState } from 'react';
import api from '../services/api';
import { X } from 'lucide-react';

export default function SupplierEditModal({ supplier, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: supplier ? supplier.name : '',
    contact_person: supplier ? supplier.contact_person || '' : '',
    contact_email: supplier ? supplier.contact_email || '' : '',
    phone: supplier ? supplier.phone || '' : '',
    address: supplier ? supplier.address || '' : '',
    lead_time_days: supplier ? supplier.lead_time_days || 1 : 1,
    rating: supplier ? supplier.rating || 0 : 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (supplier && supplier.id) {
        await api.patch(`suppliers/${supplier.id}/`, formData);
      } else {
        await api.post('suppliers/', formData);
      }
      onSave();
      onClose();
    } catch {
      alert("Failed to save supplier.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{supplier ? 'Edit Supplier' : 'Add New Supplier'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Supplier Name</label>
              <input type="text" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Contact Person</label>
                    <input type="text" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                        value={formData.contact_person} onChange={e => setFormData({...formData, contact_person: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Contact Email</label>
                    <input type="email" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                        value={formData.contact_email} onChange={e => setFormData({...formData, contact_email: e.target.value})} />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Phone</label>
                    <input type="tel" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                        value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Lead Time (Days)</label>
                    <input type="number" min="1" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                        value={formData.lead_time_days} onChange={e => setFormData({...formData, lead_time_days: e.target.value})} />
                </div>
            </div>
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Address</label>
                <textarea className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
            </div>
          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors mt-4">
            {supplier ? 'Save Changes' : 'Create Supplier'}
          </button>
        </form>
      </div>
    </div>
  );
}
