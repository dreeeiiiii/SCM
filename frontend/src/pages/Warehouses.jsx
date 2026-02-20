import { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  MapPin, Warehouse, Plus, Settings, X, Cpu, Activity, Edit, Trash2, MoreHorizontal
} from 'lucide-react';
import WarehouseEditModal from '../components/WarehouseEditModal';

// --- WAREHOUSE CARD COMPONENT ---
function WarehouseCard({ data, onEdit, onDelete, onOpenIoT }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);

  // Simplified logic, real data will come from backend
  const capacity_percent = 50;
  const isCritical = capacity_percent >= 90;

  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 hover:shadow-2xl hover:border-blue-100 transition-all duration-300 group relative overflow-hidden">
      
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors"></div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
            <Warehouse size={28} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-tight">{data.name}</h3>
            <div className="flex items-center gap-1 text-slate-500 text-sm font-medium mt-1">
              <MapPin size={14} className="text-blue-500" /> {data.location_code}
            </div>
          </div>
        </div>
        <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)} onBlur={() => setTimeout(() => setDropdownOpen(false), 150)} className="text-slate-400 hover:text-slate-600"><MoreHorizontal/></button>
            {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
                    <button onClick={onEdit} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                        <Edit size={14}/> Edit Warehouse
                    </button>
                    <button onClick={onDelete} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                        <Trash2 size={14}/> Delete Warehouse
                    </button>
                </div>
            )}
        </div>
      </div>

      <div className="mb-8 relative z-10">
        <div className="flex justify-between text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">
          <span>Utilization</span>
          <span className={isCritical ? "text-rose-600" : "text-blue-600"}>{capacity_percent}%</span>
        </div>
        <div className="h-4 w-full bg-slate-100 rounded-full p-1">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ${isCritical ? 'bg-rose-500' : 'bg-blue-500'}`} 
            style={{ width: `${capacity_percent}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-slate-100 relative z-10">
        <div className="flex gap-6">
            <div className="space-y-0.5">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Value</p>
                <p className="text-sm font-bold text-slate-700">${(data.total_inventory_value || 0).toLocaleString()}</p>
            </div>
        </div>
        
        <button 
          onClick={() => onOpenIoT(data)}
          className="bg-slate-900 text-white p-3 rounded-2xl hover:bg-blue-600 transition-all shadow-lg active:scale-95 group/btn"
        >
          <Settings size={18} className="group-hover/btn:rotate-90 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
}

// --- MAIN PAGE COMPONENT ---
export default function Warehouses() {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedWH, setSelectedWH] = useState(null);

  const fetchWarehouses = async () => {
    setLoading(true);
    try {
        const response = await api.get('warehouses/');
        setWarehouses(response.data);
        setError(null);
    } catch {
        setError('Failed to load warehouses.');
    } finally {
        setLoading(false);
    }
  }

  useEffect(() => {
    fetchWarehouses();
  }, []);

  const openModal = (wh = null) => {
    setSelectedWH(wh);
    setIsEditModalOpen(true);
  };

  const closeModal = () => {
    setSelectedWH(null);
    setIsEditModalOpen(false);
  };

  const handleSave = () => {
    fetchWarehouses();
  };

  const handleDelete = async (warehouseId) => {
      if(window.confirm('Are you sure you want to delete this warehouse? This action cannot be undone.')) {
          try {
              await api.delete(`warehouses/${warehouseId}/`);
              fetchWarehouses();
          } catch {
              alert('Failed to delete warehouse.');
          }
      }
  };

  if (loading) return (
    <div className="p-8 space-y-8 animate-pulse">
      <div className="h-12 bg-slate-200 rounded-2xl w-1/4"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-64 bg-slate-100 rounded-[2.5rem]"></div>)}
      </div>
    </div>
  );
  
  if (error) return <div className="p-10 text-center text-red-600 bg-red-50 rounded-2xl font-bold">{error}</div>;

  return (
    <div className="space-y-8 pb-24 p-2">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Facility Network</h1>
          <p className="text-slate-500 font-medium text-lg mt-1">Real-time infrastructure and IoT monitoring.</p>
        </div>
        <button onClick={() => openModal()} className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-[2rem] font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95">
          <Plus size={20} /> Add New Facility
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {warehouses.map(wh => (
          <WarehouseCard 
            key={wh.id} 
            data={wh} 
            onEdit={() => openModal(wh)}
            onDelete={() => handleDelete(wh.id)}
            onOpenIoT={() => {}} // Placeholder for IoT modal
          />
        ))}
      </div>

      <WarehouseEditModal
        key={selectedWH ? selectedWH.id : 'new'}
        isOpen={isEditModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        warehouse={selectedWH}
      />
      
      {/* SensorConfigModal is preserved but not wired to a real action yet */}
    </div>
  );
}