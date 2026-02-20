import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { 
  Users, Phone, Star, Clock, MoreHorizontal, 
  Search, Plus, Truck, Edit, Trash2 
} from 'lucide-react';
import SupplierEditModal from '../components/SupplierEditModal'; // Import the modal

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const fetchSuppliers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('suppliers/', { params: { search: searchTerm } });
      setSuppliers(response.data);
      setError(null);
    } catch {
      setError('Failed to fetch suppliers.');
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => fetchSuppliers(), 300);
    return () => clearTimeout(delayDebounceFn);
  }, [fetchSuppliers]);

  const openModal = (supplier = null) => {
    setSelectedSupplier(supplier);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedSupplier(null);
    setIsModalOpen(false);
  };

  const handleSave = () => {
    fetchSuppliers();
  };

  const handleDelete = async (supplierId) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await api.delete(`suppliers/${supplierId}/`);
        fetchSuppliers();
      } catch {
        alert('Failed to delete supplier.');
      }
    }
  };
  
  return (
    <div className="space-y-8 pb-20">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Supplier Network</h1>
          <p className="text-slate-500 font-medium">Manage vendor relationships and performance ratings.</p>
        </div>
        <button onClick={() => openModal()} className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-lg">
          <Plus size={18} /> Add Supplier
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search suppliers by name or contact..." 
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* SUPPLIER GRID & LOADING/ERROR STATES */}
      {loading ? (
        <div className="text-center py-20 text-slate-500 font-bold animate-pulse">Loading supplier network...</div>
      ) : error ? (
        <div className="text-center py-20 bg-red-50 text-red-600 rounded-2xl font-bold">{error}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.map(supplier => (
            <SupplierCard 
              key={supplier.id} 
              supplier={supplier} 
              onEdit={() => openModal(supplier)}
              onDelete={() => handleDelete(supplier.id)}
            />
          ))}
        </div>
      )}

      {/* MODAL */}
      <SupplierEditModal 
        key={selectedSupplier ? selectedSupplier.id : 'new'}
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        supplier={selectedSupplier}
      />
    </div>
  );
}

// Supplier Card component with dropdown for actions
function SupplierCard({ supplier, onEdit, onDelete }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 hover:shadow-xl transition-all group relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">
          {supplier.name.charAt(0)}
        </div>
        <div className="relative">
          <button onClick={() => setDropdownOpen(!dropdownOpen)} onBlur={() => setTimeout(() => setDropdownOpen(false), 150)} className="text-slate-400 hover:text-slate-600"><MoreHorizontal/></button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
              <button onClick={onEdit} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                <Edit size={14}/> Edit Supplier
              </button>
              <button onClick={onDelete} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <Trash2 size={14}/> Delete Supplier
              </button>
            </div>
          )}
        </div>
      </div>

      <h3 className="text-xl font-black text-slate-900 mb-1">{supplier.name}</h3>
      
      <div className="flex items-center gap-2 mb-6">
        <div className="flex bg-slate-100 px-2 py-1 rounded-lg">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={i < Math.floor(supplier.rating) ? "text-amber-400 fill-amber-400" : "text-slate-300"} />
          ))}
        </div>
        <span className="text-xs font-bold text-slate-500">{parseFloat(supplier.rating).toFixed(1)} / 5.0</span>
      </div>

      <div className="space-y-3 text-sm border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 text-slate-600">
          <Users size={16} className="text-slate-400"/> {supplier.contact_person || 'N/A'}
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          <Phone size={16} className="text-slate-400"/> {supplier.phone || 'N/A'}
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          <Clock size={16} className="text-slate-400"/> {supplier.lead_time_days} Days Lead Time
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <Truck size={14} /> Active POs
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${supplier.active_orders > 0 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
          {supplier.active_orders} Orders
        </span>
      </div>
    </div>
  );
}