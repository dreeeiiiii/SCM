import { useEffect, useState } from 'react';
import api from '../services/api';
import { 
  Box, Plus, Edit, Trash2, MoreHorizontal
} from 'lucide-react';
import CategoryEditModal from '../components/CategoryEditModal';

// --- CATEGORY CARD COMPONENT ---
function CategoryCard({ data, onEdit, onDelete }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 hover:shadow-2xl hover:border-blue-100 transition-all duration-300 group relative">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
            <Box size={28} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 leading-tight">{data.name}</h3>
            <p className="text-slate-500 text-sm font-medium mt-1">{data.description}</p>
          </div>
        </div>
        <div className="relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)} onBlur={() => setTimeout(() => setDropdownOpen(false), 150)} className="text-slate-400 hover:text-slate-600"><MoreHorizontal/></button>
            {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 py-2 border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
                    <button onClick={onEdit} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">
                        <Edit size={14}/> Edit Category
                    </button>
                    <button onClick={onDelete} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                        <Trash2 size={14}/> Delete Category
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}

// --- MAIN PAGE COMPONENT ---
export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
        const response = await api.get('categories/');
        setCategories(response.data);
        setError(null);
    } catch {
        setError('Failed to load categories.');
    } finally {
        setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const openModal = (category = null) => {
    setSelectedCategory(category);
    setIsEditModalOpen(true);
  };

  const closeModal = () => {
    setSelectedCategory(null);
    setIsEditModalOpen(false);
  };

  const handleSave = () => {
    fetchCategories();
  };

  const handleDelete = async (categoryId) => {
      if(window.confirm('Are you sure you want to delete this category? This action cannot be undone.')) {
          try {
              await api.delete(`categories/${categoryId}/`);
              fetchCategories();
          } catch {
              alert('Failed to delete category.');
          }
      }
  };

  if (loading) return (
    <div className="p-8 space-y-8 animate-pulse">
      <div className="h-12 bg-slate-200 rounded-2xl w-1/4"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-32 bg-slate-100 rounded-[2.5rem]"></div>)}
      </div>
    </div>
  );
  
  if (error) return <div className="p-10 text-center text-red-600 bg-red-50 rounded-2xl font-bold">{error}</div>;

  return (
    <div className="space-y-8 pb-24 p-2">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Product Categories</h1>
          <p className="text-slate-500 font-medium text-lg mt-1">Organize your inventory by grouping products.</p>
        </div>
        <button onClick={() => openModal()} className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-[2rem] font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95">
          <Plus size={20} /> Add New Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map(cat => (
          <CategoryCard 
            key={cat.id} 
            data={cat} 
            onEdit={() => openModal(cat)}
            onDelete={() => handleDelete(cat.id)}
          />
        ))}
      </div>

      <CategoryEditModal
        key={selectedCategory ? selectedCategory.id : 'new'}
        isOpen={isEditModalOpen}
        onClose={closeModal}
        onSave={handleSave}
        category={selectedCategory}
      />
      
    </div>
  );
}
