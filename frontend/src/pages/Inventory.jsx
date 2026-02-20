import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import { 
  Search, Filter, Plus, Edit3, Trash2,
  QrCode, Box, Calendar, Cpu 
} from 'lucide-react';
import ProductEditModal from '../components/ProductEditModal'; // Import the modal

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // State for the modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('products/', {
        params: {
          search: searchTerm,
          // You could add status filtering in the backend if needed
        }
      });
      // The API returns a list of product objects
      // We need to calculate the quantity from the stock_items array
      const productsWithQuantity = response.data.map(p => ({
        ...p,
        quantity: p.stock_items.reduce((sum, item) => sum + item.quantity, 0),
        // For simplicity, we'll display the first location found
        location: p.stock_items.length > 0 ? p.stock_items[0].warehouse_name : 'N/A',
        batch: p.stock_items.length > 0 ? p.stock_items[0].batch : 'N/A',
        expiry: p.stock_items.length > 0 ? p.stock_items[0].expiry_date : null,
        min_stock: p.reorder_level
      }));
      setProducts(productsWithQuantity);
      setError(null);
    } catch {
      setError("Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]); // Initial fetch

  // This useEffect will re-fetch when the search term changes
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 300); // Debounce search requests

    return () => clearTimeout(delayDebounceFn);
  }, [fetchProducts]);

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`products/${productId}/`);
        fetchProducts(); // Refresh the list
      } catch {
        alert('Failed to delete product.');
      }
    }
  };

  const openModal = (product = null) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  const handleSave = () => {
    fetchProducts(); // Refresh data after saving
  };

  const filteredProducts = products.filter(product => {
    // Backend search is already handling the name/sku filtering.
    // We only need to apply the status filter on the client side.
    if (filterStatus === "low") return product.quantity > 0 && product.quantity <= product.min_stock;
    if (filterStatus === "out") return product.quantity === 0;
    return true;
  });

  return (
    <div className="space-y-8 pb-20">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Inventory Intelligence</h1>
          <p className="text-slate-500 font-medium">Batch tracking, IoT location mapping, and replenishment.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 group">
            <QrCode size={18} className="group-hover:scale-110 transition-transform" /> Scan Item
          </button>
          <button onClick={() => openModal()} className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-2xl font-black text-sm hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      {/* --- CONTROLS BAR --- */}
      <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search SKU or Product Name..." 
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-bold text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          <FilterButton label="Active" active={filterStatus === 'all'} onClick={() => setFilterStatus('all')} />
          <FilterButton label="Low Stock" active={filterStatus === 'low'} onClick={() => setFilterStatus('low')} color="text-amber-600 bg-amber-50 border-amber-200" />
          <FilterButton label="Out of Stock" active={filterStatus === 'out'} onClick={() => setFilterStatus('out')} color="text-red-600 bg-red-50 border-red-200" />
        </div>
      </div>

      {/* --- TABLE & LOADING/ERROR STATES --- */}
      {loading ? (
        <div className="p-10 animate-pulse text-slate-400 font-black italic text-center">LOADING INVENTORY DATA...</div>
      ) : error ? (
        <div className="p-10 text-red-600 bg-red-50 rounded-2xl text-center font-bold">{error}</div>
      ) : (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product & Batch</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Location</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Stock Level</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredProducts.map(item => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-slate-100 rounded-2xl text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <Box size={20} />
                        </div>
                        <div>
                          <p className="font-black text-slate-900 leading-none">{item.name}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-[10px] font-bold bg-slate-900 text-white px-2 py-0.5 rounded shadow-sm">{item.sku}</span>
                            {item.category?.name && (
                              <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded shadow-sm">{item.category.name.toUpperCase()}</span>
                            )}
                            <span className="text-[10px] font-bold text-slate-400">BATCH: {item.batch}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-8 py-6 text-center">
                      <div className="inline-flex flex-col items-center">
                        <div className="flex items-center gap-2 text-sm font-black text-slate-700 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                          <Cpu size={14} className="text-blue-500" /> {item.location}
                        </div>
                        {/* last_scan is not in the model, so we remove it for now */}
                      </div>
                    </td>

                    <td className="px-8 py-6 w-56">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black text-slate-900">{item.quantity} Units</span>
                        <StatusLabel qty={item.quantity} min={item.min_stock} />
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${getStockColor(item.quantity, item.min_stock)}`}
                          style={{ width: `${Math.min((item.quantity / (item.min_stock * 2)) * 100, 100)}%` }} // Improved progress bar logic
                        ></div>
                      </div>
                    </td>

                    <td className="px-8 py-6 text-sm font-bold text-slate-600">
                      {item.expiry ? (
                        <div className="flex items-center gap-2 text-rose-600">
                          <Calendar size={14} /> {item.expiry}
                        </div>
                      ) : <span className="text-slate-300">—</span>}
                    </td>

                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openModal(item)} className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                          <Edit3 size={18} />
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- MODAL --- */}
      <ProductEditModal 
        key={selectedProduct ? selectedProduct.id : 'new'}
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        product={selectedProduct}
      />
    </div>
  );
}

// --- SUB COMPONENTS (unchanged) ---

function FilterButton({ label, active, onClick, color }) {
  return (
    <button onClick={onClick} className={`px-5 py-2 rounded-2xl text-xs font-black transition-all border whitespace-nowrap ${active ? (color || 'bg-slate-900 text-white border-slate-900') : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'}`}>
      {label}
    </button>
  );
}

function StatusLabel({ qty, min }) {
  if (qty === 0) return <span className="text-[10px] font-black text-rose-600 uppercase">Empty</span>;
  if (qty <= min) return <span className="text-[10px] font-black text-amber-600 uppercase">Critical</span>;
  return <span className="text-[10px] font-black text-emerald-600 uppercase">Healthy</span>;
}

function getStockColor(qty, min) {
  if (qty === 0) return 'bg-rose-500';
  if (qty <= min) return 'bg-amber-500';
  return 'bg-blue-600';
}