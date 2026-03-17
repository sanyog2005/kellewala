import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, 
  User, 
  Plus, 
  Trash2, 
  Search, 
  Printer, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  X, 
  Minus, 
  CreditCard,
  Calculator,
  ChevronRight,
  Package,
  ArrowRight,
  Percent
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Helper Components ---

const CreditWarning = ({ currentDebt, limit, projectedTotal }) => {
  const newTotal = currentDebt + projectedTotal;
  const usagePercent = Math.min((newTotal / limit) * 100, 100);
  const isExceeded = newTotal > limit;
  
  let statusColor = 'bg-emerald-500';
  let textColor = 'text-emerald-800';
  let bgColor = 'bg-emerald-50';
  let borderColor = 'border-emerald-100';

  if (usagePercent > 75) {
    statusColor = 'bg-amber-500';
    textColor = 'text-amber-800';
    bgColor = 'bg-amber-50';
    borderColor = 'border-amber-100';
  }
  if (usagePercent > 95 || isExceeded) {
    statusColor = 'bg-red-500';
    textColor = 'text-red-800';
    bgColor = 'bg-red-50';
    borderColor = 'border-red-100';
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-5 rounded-2xl border ${borderColor} ${bgColor} relative overflow-hidden`}
    >
      <div className="flex justify-between items-center mb-3 relative z-10">
        <span className={`text-xs font-black uppercase tracking-wider ${textColor}`}>Credit Limit</span>
        <span className={`text-sm font-black ${textColor}`}>{usagePercent.toFixed(1)}% Used</span>
      </div>
      
      <div className="h-3 w-full bg-white/60 rounded-full overflow-hidden mb-3 relative z-10">
        <motion.div 
          className={`h-full ${statusColor}`} 
          initial={{ width: 0 }}
          animate={{ width: `${usagePercent}%` }}
          transition={{ duration: 0.8, ease: "circOut" }}
        />
      </div>

      <div className="flex justify-between text-xs font-medium text-slate-600 relative z-10">
        <span>Available: <span className="font-bold">₹{(limit - newTotal).toLocaleString()}</span></span>
        <span>Limit: <span className="font-bold">₹{limit.toLocaleString()}</span></span>
      </div>
      
      {isExceeded && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="mt-3 flex items-start gap-2 text-xs text-red-700 font-bold bg-red-100/50 p-2 rounded-lg"
        >
          <AlertTriangle size={14} className="mt-0.5 shrink-0" />
          <span>Transaction exceeds credit limit by ₹{(newTotal - limit).toLocaleString()}</span>
        </motion.div>
      )}
    </motion.div>
  );
};

const InvoiceModal = ({ isOpen, onClose, invoiceData }) => {
  if (!isOpen || !invoiceData) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
            <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle className="text-green-600" size={20} />
            </div>
            Invoice Generated
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto font-mono text-sm bg-white">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-1">KELLEWALA</h1>
            <p className="text-slate-500 font-medium">Wholesale Market Yard, Bangalore</p>
            <p className="text-slate-400 text-xs mt-1">GSTIN: 29AAAAA0000A1Z5</p>
          </div>

          <div className="flex justify-between mb-8 border-b-2 border-dashed border-slate-200 pb-6">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">Bill To</p>
              <p className="font-bold text-lg text-slate-800">{invoiceData.customer.name}</p>
              <p className="text-slate-500">ID: {invoiceData.customer.id}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">Invoice Details</p>
              <p className="font-bold text-lg text-slate-800">{invoiceData.id}</p>
              <p className="text-slate-500">{invoiceData.date}</p>
            </div>
          </div>

          <table className="w-full text-left mb-8">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-3 font-bold">Item</th>
                <th className="py-3 text-center font-bold">Qty</th>
                <th className="py-3 text-right font-bold">Price</th>
                <th className="py-3 text-right font-bold">Disc.</th>
                <th className="py-3 text-right font-bold">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoiceData.items.map((item, idx) => {
                const itemTotal = item.price * item.qty;
                const itemDisc = itemTotal * (item.discount / 100);
                return (
                  <tr key={idx}>
                    <td className="py-3 font-medium text-slate-700">{item.name}</td>
                    <td className="py-3 text-center text-slate-500">{item.qty}</td>
                    <td className="py-3 text-right text-slate-500">₹{item.price}</td>
                    <td className="py-3 text-right text-red-500">
                      {item.discount > 0 ? `-${item.discount}%` : '-'}
                    </td>
                    <td className="py-3 text-right font-bold text-slate-800">₹{(itemTotal - itemDisc).toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-72 space-y-3 bg-slate-50 p-6 rounded-xl">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal (Gross)</span>
                <span className="font-medium">₹{invoiceData.grossTotal.toLocaleString()}</span>
              </div>
              {invoiceData.itemDiscountTotal > 0 && (
                <div className="flex justify-between text-slate-500 text-xs">
                  <span>Item Discounts</span>
                  <span className="text-red-500">- ₹{invoiceData.itemDiscountTotal.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-red-600">
                <span>Global Disc. ({invoiceData.globalDiscount}%)</span>
                <span className="font-medium">- ₹{invoiceData.globalDiscountAmt.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Tax ({invoiceData.taxRate}%)</span>
                <span className="font-medium">+ ₹{invoiceData.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-3 mt-2">
                <span className="font-black text-slate-800 text-lg">Total</span>
                <span className="font-black text-indigo-600 text-lg">₹{invoiceData.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-200 rounded-xl transition-colors">
            Close
          </button>
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl flex items-center gap-2 font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95">
            <Printer size={18} /> Print Invoice
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Component ---

const Billing = () => {
  // --- State ---
  const [selectedDistributor, setSelectedDistributor] = useState(null);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Global Billing State
  const [globalDiscount, setGlobalDiscount] = useState(0);
  const [isTaxEnabled, setIsTaxEnabled] = useState(false);
  const [taxRate, setTaxRate] = useState(5); // Default GST 5%
  
  const [generatedInvoice, setGeneratedInvoice] = useState(null);

  // --- Mock Data ---
  const distributors = [
    { id: 101, name: 'Raju Fruits', creditLimit: 50000, currentOutstanding: 45000, blocked: false, tier: 'Silver' },
    { id: 102, name: 'Metro Traders', creditLimit: 100000, currentOutstanding: 2000, blocked: false, tier: 'Gold' },
    { id: 103, name: 'New Age Vendors', creditLimit: 20000, currentOutstanding: 21000, blocked: true, tier: 'Bronze' },
    { id: 104, name: 'Fresh Basket', creditLimit: 75000, currentOutstanding: 0, blocked: false, tier: 'Platinum' },
  ];

  const products = [
    { id: 'B-103', name: 'Yelakki (Ripe)', price: 850, stock: 20, category: 'Banana' },
    { id: 'B-105', name: 'G9 Bananas (Ripe)', price: 450, stock: 50, category: 'Banana' },
    { id: 'B-106', name: 'Robusta (Turning)', price: 400, stock: 15, category: 'Banana' },
    { id: 'P-201', name: 'Papaya (Semi-Ripe)', price: 30, stock: 100, category: 'Papaya', unit: 'kg' },
    { id: 'M-305', name: 'Alphonso (Raw)', price: 1200, stock: 10, category: 'Mango' },
  ];

  // --- Calculations ---
  
  // 1. Gross Total (Price * Qty)
  const grossTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.qty), 0), [cart]);

  // 2. Item Level Discounts
  const itemDiscountTotal = useMemo(() => cart.reduce((sum, item) => {
    return sum + ((item.price * item.qty) * (item.discount / 100));
  }, 0), [cart]);

  // 3. Subtotal after Item Discounts
  const subtotalAfterItemDisc = grossTotal - itemDiscountTotal;

  // 4. Global Discount Amount (Applied on the subtotal)
  const globalDiscountAmt = useMemo(() => Math.round(subtotalAfterItemDisc * (globalDiscount / 100)), [subtotalAfterItemDisc, globalDiscount]);

  // 5. Taxable Amount
  const taxableAmount = subtotalAfterItemDisc - globalDiscountAmt;

  // 6. Tax Amount
  const taxAmt = useMemo(() => isTaxEnabled ? Math.round(taxableAmount * (taxRate / 100)) : 0, [taxableAmount, isTaxEnabled, taxRate]);

  // 7. Final Total
  const finalTotal = taxableAmount + taxAmt;

  // --- Credit Logic ---
  const outstandingAfterBill = selectedDistributor 
    ? selectedDistributor.currentOutstanding + finalTotal 
    : 0;
  
  const isCreditExceeded = selectedDistributor 
    ? outstandingAfterBill > selectedDistributor.creditLimit 
    : false;

  // --- Handlers ---
  const addToCart = (product) => {
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
      if (existing.qty < product.stock) {
        setCart(cart.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
    } else {
      setCart([...cart, { ...product, qty: 1, discount: 0 }]); // Initialize discount to 0
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(c => {
      if (c.id === id) {
        const newQty = Math.max(1, c.qty + delta);
        const product = products.find(p => p.id === id);
        return { ...c, qty: Math.min(newQty, product.stock) };
      }
      return c;
    }));
  };

  const updateItemDiscount = (id, newDiscount) => {
    setCart(cart.map(c => c.id === id ? { ...c, discount: Math.min(Math.max(0, newDiscount), 100) } : c));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(c => c.id !== id));
  };

  const handleCheckout = () => {
    if (!selectedDistributor) return;
    
    setGeneratedInvoice({
      id: `INV-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toLocaleDateString(),
      customer: selectedDistributor,
      items: cart,
      grossTotal,
      itemDiscountTotal,
      subtotal: subtotalAfterItemDisc,
      globalDiscount: globalDiscount,
      globalDiscountAmt: globalDiscountAmt,
      taxRate: isTaxEnabled ? taxRate : 0,
      tax: taxAmt,
      total: finalTotal
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 flex flex-col h-screen overflow-hidden">
      
      {/* Top Bar */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex justify-between items-center mb-8 shrink-0"
      >
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3 text-slate-900 tracking-tight">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
               <Calculator size={24} /> 
            </div>
            POS & Billing
          </h1>
          <p className="text-slate-500 font-medium ml-14">Create invoices and manage counter sales.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-5 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="bg-slate-100 p-1.5 rounded-full">
                <User size={18} className="text-slate-500" />
            </div>
            <span className="font-bold text-sm text-slate-700">Admin: John Doe</span>
          </div>
        </div>
      </motion.header>

      <div className="flex flex-col lg:flex-row gap-8 flex-1 overflow-hidden">
        
        {/* LEFT: Product Catalog */}
        <div className="lg:w-7/12 flex flex-col gap-6 overflow-hidden">
          
          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-2 shrink-0 pr-6"
          >
            <div className="p-3">
               <Search className="text-slate-400" size={22} />
            </div>
            <input 
              type="text" 
              placeholder="Search products..." 
              className="flex-1 outline-none text-slate-700 placeholder-slate-400 font-medium text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="h-8 w-px bg-slate-100 mx-2"></div>
            <select className="bg-transparent text-sm font-bold text-slate-600 outline-none cursor-pointer hover:text-indigo-600 transition-colors">
              <option>All Categories</option>
              <option>Banana</option>
              <option>Mango</option>
              <option>Papaya</option>
            </select>
          </motion.div>

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto pr-2 pb-2 scroll-smooth">
            <motion.div 
                className="grid grid-cols-2 xl:grid-cols-3 gap-5"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
                }}
            >
              {products
                .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(p => (
                <motion.div 
                  key={p.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => addToCart(p)}
                  className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm cursor-pointer group flex flex-col justify-between h-48 relative overflow-hidden"
                >
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-slate-50 rounded-full group-hover:bg-indigo-50 transition-colors z-0" />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded-md">{p.category}</span>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${p.stock < 20 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        {p.stock} {p.unit || 'Crates'}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-indigo-600 transition-colors">{p.name}</h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">{p.id}</p>
                  </div>

                  <div className="relative z-10 mt-auto flex justify-between items-end">
                    <span className="text-2xl font-black text-slate-900">₹{p.price}</span>
                    <div className="bg-slate-100 text-slate-400 p-2 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                      <Plus size={20} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* RIGHT: Cart & Checkout Sidebar */}
        <div className="lg:w-5/12 flex flex-col gap-6 overflow-hidden h-full">
          
          {/* Cart Section */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 flex-1 flex flex-col overflow-hidden"
          >
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 backdrop-blur">
              <h3 className="font-black text-slate-800 flex items-center gap-3 text-lg">
                <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100">
                    <ShoppingCart size={18} className="text-indigo-600" /> 
                </div>
                Current Invoice
              </h3>
              <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full">
                {cart.length} Items
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <AnimatePresence>
                {cart.length === 0 ? (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="h-full flex flex-col items-center justify-center text-slate-400 gap-4"
                    >
                    <div className="bg-slate-50 p-6 rounded-full border border-slate-100">
                        <Package size={40} strokeWidth={1.5} className="text-slate-300" />
                    </div>
                    <p className="font-medium">Cart is empty. Select items to begin.</p>
                    </motion.div>
                ) : (
                    cart.map((item) => (
                    <motion.div 
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex flex-col p-4 bg-white border border-slate-100 rounded-2xl hover:border-indigo-100 hover:shadow-md transition-all group gap-3"
                    >
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <h4 className="font-bold text-slate-800 text-sm mb-1">{item.name}</h4>
                                <p className="text-xs font-medium text-slate-400">Rate: ₹{item.price}</p>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full -mt-2 -mr-2">
                                <Trash2 size={18} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-1 border border-slate-200">
                                    <button onClick={() => updateQty(item.id, -1)} className="p-1.5 hover:bg-white rounded-lg shadow-sm text-slate-500 hover:text-slate-700 transition-colors"><Minus size={14} /></button>
                                    <span className="w-6 text-center text-sm font-bold text-slate-700">{item.qty}</span>
                                    <button onClick={() => updateQty(item.id, 1)} className="p-1.5 hover:bg-white rounded-lg shadow-sm text-indigo-600"><Plus size={14} /></button>
                                </div>
                                {/* Item Level Discount Input */}
                                <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-2 py-1 border border-slate-200">
                                    <Percent size={14} className="text-slate-400" />
                                    <input 
                                        type="number" 
                                        placeholder="Disc%" 
                                        className="w-8 bg-transparent text-xs font-bold text-slate-700 outline-none"
                                        value={item.discount > 0 ? item.discount : ''}
                                        onChange={(e) => updateItemDiscount(item.id, parseFloat(e.target.value) || 0)}
                                    />
                                </div>
                            </div>
                            
                            <div className="text-right">
                                <div className="font-black text-slate-900 text-sm">
                                    ₹{Math.round((item.price * item.qty) * (1 - item.discount/100)).toLocaleString()}
                                </div>
                                {item.discount > 0 && (
                                    <span className="text-[10px] text-red-500 font-bold line-through">
                                        ₹{(item.price * item.qty).toLocaleString()}
                                    </span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                    ))
                )}
              </AnimatePresence>
            </div>

            {/* Calculations Area */}
            <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                 <span className="text-slate-500 font-medium">Subtotal (After Item Disc.)</span>
                 <span className="font-bold text-slate-700">₹{subtotalAfterItemDisc.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                 <span className="text-slate-500 font-medium">Global Discount (%)</span>
                 <input 
                   type="number" 
                   value={globalDiscount} 
                   onChange={e => setGlobalDiscount(Number(e.target.value))}
                   className="w-20 text-right p-2 border border-slate-200 rounded-lg bg-white outline-none focus:border-indigo-500 font-bold text-slate-700"
                   min="0" max="100"
                 />
              </div>
              <div className="flex items-center justify-between text-sm">
                 <div className="flex items-center gap-3">
                    <label className="text-slate-500 font-medium flex items-center gap-2 cursor-pointer select-none">
                        <input 
                            type="checkbox" 
                            checked={isTaxEnabled} 
                            onChange={e => setIsTaxEnabled(e.target.checked)}
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4" 
                        />
                        Apply Tax
                    </label>
                    {isTaxEnabled && (
                        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-md px-2 py-0.5">
                            <input 
                                type="number" 
                                value={taxRate} 
                                onChange={(e) => setTaxRate(Number(e.target.value))}
                                className="w-8 text-xs font-bold text-slate-700 outline-none text-right"
                            />
                            <span className="text-xs text-slate-400 font-bold">%</span>
                        </div>
                    )}
                 </div>
                 <span className="font-mono font-bold text-slate-700">₹{taxAmt}</span>
              </div>
              
              <div className="border-t-2 border-dashed border-slate-200 pt-4 flex justify-between items-center">
                <span className="font-black text-slate-700 text-lg">Total</span>
                <span className="text-3xl font-black text-indigo-600 tracking-tight">₹{finalTotal.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>

          {/* Customer & Checkout Section */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6 shrink-0"
          >
             <div className="mb-6">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Select Customer</label>
                <div className="relative group">
                  <User size={18} className="absolute left-4 top-3.5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                  <select 
                    className="w-full pl-11 pr-10 py-3.5 border-2 border-slate-200 rounded-xl bg-slate-50 outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 appearance-none text-sm font-bold text-slate-700 cursor-pointer transition-all hover:bg-white"
                    onChange={(e) => setSelectedDistributor(distributors.find(d => d.id === parseInt(e.target.value)))}
                    value={selectedDistributor?.id || ''}
                  >
                    <option value="">-- Guest / Walk-in --</option>
                    {distributors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.tier})</option>
                    ))}
                  </select>
                  <ChevronRight size={18} className="absolute right-4 top-3.5 text-slate-400 rotate-90 pointer-events-none" />
                </div>
             </div>

             <AnimatePresence>
                {selectedDistributor && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginBottom: 24 }}
                        exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                        className="overflow-hidden"
                    >
                    <CreditWarning 
                        currentDebt={selectedDistributor.currentOutstanding} 
                        limit={selectedDistributor.creditLimit}
                        projectedTotal={finalTotal}
                    />
                    </motion.div>
                )}
             </AnimatePresence>

             <motion.button 
               whileHover={{ scale: 1.02 }}
               whileTap={{ scale: 0.98 }}
               onClick={handleCheckout}
               disabled={isCreditExceeded || cart.length === 0}
               className={`w-full py-4 rounded-xl font-bold text-white shadow-xl flex items-center justify-center gap-3 transition-all
                 ${isCreditExceeded || cart.length === 0
                   ? 'bg-slate-300 cursor-not-allowed text-slate-500 shadow-none' 
                   : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'}
               `}
             >
               {isCreditExceeded ? <X size={20} /> : <CreditCard size={20} />}
               <span className="text-lg">{isCreditExceeded ? 'Credit Limit Exceeded' : 'Generate Invoice'}</span>
               {!isCreditExceeded && <ArrowRight size={20} className="opacity-60" />}
             </motion.button>
          </motion.div>

        </div>
      </div>

      <AnimatePresence>
        {generatedInvoice && (
            <InvoiceModal 
                isOpen={!!generatedInvoice} 
                onClose={() => setGeneratedInvoice(null)} 
                invoiceData={generatedInvoice} 
            />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Billing;