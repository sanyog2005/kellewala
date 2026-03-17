import React, { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Filter, 
  ShoppingBag,
  ArrowRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PRODUCTS = [
  { id: 1, name: 'G9 Cavendish', category: 'Banana', price: 450, stock: 120, unit: 'Crate', image: 'bg-yellow-100' },
  { id: 2, name: 'Yelakki', category: 'Banana', price: 850, stock: 45, unit: 'Crate', image: 'bg-yellow-50' },
  { id: 3, name: 'Robusta', category: 'Banana', price: 400, stock: 80, unit: 'Crate', image: 'bg-green-50' },
  { id: 4, name: 'Red Banana', category: 'Banana', price: 1200, stock: 15, unit: 'Crate', image: 'bg-red-50' },
  { id: 5, name: 'Nendran', category: 'Banana', price: 650, stock: 60, unit: 'Crate', image: 'bg-yellow-100' },
  { id: 6, name: 'Papaya (Solo)', category: 'Papaya', price: 350, stock: 200, unit: 'Box', image: 'bg-orange-50' },
];

const BrowseOrder = () => {
  const [cart, setCart] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = PRODUCTS.filter(p => 
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const updateCart = (id, delta) => {
    setCart(prev => {
      const currentQty = prev[id] || 0;
      const newQty = Math.max(0, currentQty + delta);
      if (newQty === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: newQty };
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find(p => p.id === parseInt(id));
    return sum + (product.price * qty);
  }, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-6 lg:p-8 min-h-screen bg-slate-50 font-sans"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Browse & Order</h1>
          <p className="text-slate-500 font-medium mt-1">Select fresh stock for your store.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full bg-white border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>
          <button className="bg-white border border-slate-200 p-2.5 rounded-xl text-slate-500 hover:text-slate-700 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div variants={itemVariants} className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              selectedCategory === cat 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Product Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => {
          const qty = cart[product.id] || 0;
          return (
            <motion.div 
              key={product.id}
              whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
              className={`bg-white p-5 rounded-3xl border ${qty > 0 ? 'border-emerald-500 ring-1 ring-emerald-500' : 'border-slate-200'} shadow-sm transition-all group`}
            >
              <div className={`h-40 rounded-2xl mb-4 ${product.image} flex items-center justify-center relative overflow-hidden`}>
                <span className="text-6xl group-hover:scale-110 transition-transform duration-500">🍌</span>
                {product.stock < 30 && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">Low Stock</span>
                )}
              </div>
              
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{product.category}</p>
                  <h3 className="text-lg font-black text-slate-900 leading-tight">{product.name}</h3>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-slate-900">₹{product.price}</p>
                  <p className="text-[10px] font-bold text-slate-400">per {product.unit}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">
                  Stock: <span className={product.stock < 30 ? 'text-red-500' : 'text-emerald-600'}>{product.stock}</span>
                </span>
                
                {qty === 0 ? (
                  <button 
                    onClick={() => updateCart(product.id, 1)}
                    className="bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-600 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <Plus size={14} /> Add
                  </button>
                ) : (
                  <div className="flex items-center gap-3 bg-emerald-50 rounded-xl px-2 py-1">
                    <button onClick={() => updateCart(product.id, -1)} className="p-1 text-emerald-700 hover:bg-white rounded-lg transition-colors"><Minus size={14}/></button>
                    <span className="font-bold text-emerald-800 text-sm w-4 text-center">{qty}</span>
                    <button onClick={() => updateCart(product.id, 1)} className="p-1 text-emerald-700 hover:bg-white rounded-lg transition-colors"><Plus size={14}/></button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Floating Cart Bar */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-96 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl z-50 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="bg-emerald-500 p-3 rounded-xl text-white">
                <ShoppingBag size={24} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">{totalItems} Items Added</p>
                <h4 className="text-xl font-bold">₹ {totalPrice.toLocaleString()}</h4>
              </div>
            </div>
            <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors flex items-center gap-2">
              Checkout <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default BrowseOrder;