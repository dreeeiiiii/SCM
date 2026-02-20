import { useState, useEffect } from 'react';
import api from '../services/api';
import { X } from 'lucide-react';

export default function ProductEditModal({ product, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: product ? product.name : '',
    sku: product ? product.sku : '',
    category: product ? product.category?.id || '' : '',
    supplier: product ? product.supplier?.id || '' : '',
    unit_price: product ? product.unit_price : 0,
    reorder_level: product ? product.reorder_level : 0,
    description: product ? product.description || '' : ''
  });
  const [options, setOptions] = useState({ categories: [], suppliers: [] });

  useEffect(() => {
    if (isOpen) {
      // Fetch categories and suppliers for dropdowns
      Promise.all([api.get('categories/'), api.get('suppliers/')]).then(([c, s]) => {
        setOptions({ categories: c.data, suppliers: s.data });
      });
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (product && product.id) {
        // Update existing product
        await api.patch(`products/${product.id}/`, formData);
      } else {
        // Create new product
        await api.post('products/', formData);
      }
      onSave(); // Refresh the inventory list
      onClose(); // Close the modal
    } catch {
      alert("Failed to save product.");
      // You might want to show an error message to the user here
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Product Name</label>
              <input type="text" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">SKU</label>
              <input type="text" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Category</label>
              <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                <option value="">Select Category</option>
                {options.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Supplier</label>
              <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                value={formData.supplier} onChange={e => setFormData({...formData, supplier: e.target.value})}>
                <option value="">Select Supplier</option>
                {options.suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Unit Price ($)</label>
                <input type="number" step="0.01" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    value={formData.unit_price} onChange={e => setFormData({...formData, unit_price: e.target.value})} />
            </div>
            <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Reorder Level (Units)</label>
                <input type="number" required className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    value={formData.reorder_level} onChange={e => setFormData({...formData, reorder_level: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
            <textarea className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl" rows="3"
                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>

          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors mt-4">
            {product ? 'Save Changes' : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
