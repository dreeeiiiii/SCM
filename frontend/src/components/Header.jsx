import { useState } from 'react';
import { Search, Bell, Settings, Plus } from 'lucide-react';
import StockAdjustmentModal from './StockAdjustmentModal';

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between mb-8 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl outline-none text-sm" />
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 transition-colors"
          >
            <Plus size={16} /> Quick Stock Adj.
          </button>
          {/* ... existing notification/settings icons ... */}
        </div>
      </header>

      <StockAdjustmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onRefresh={() => window.location.reload()} // Quick way to see changes across pages
      />
    </>
  );
}