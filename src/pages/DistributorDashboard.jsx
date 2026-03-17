import React, { useState } from 'react';
import { 
  LayoutDashboard,
  ShoppingCart, 
  Package, 
  FileText, 
  TrendingUp, 
  AlertCircle, 
  ChevronRight, 
  Clock,
  CheckCircle2,
  Truck,
  X,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// --- Mock Data ---
const PURCHASE_HISTORY = [
  { month: 'Jan', amount: 45000, orders: 12 },
  { month: 'Feb', amount: 52000, orders: 15 },
  { month: 'Mar', amount: 48000, orders: 13 },
  { month: 'Apr', amount: 61000, orders: 18 },
  { month: 'May', amount: 55000, orders: 16 },
  { month: 'Jun', amount: 67000, orders: 22 },
  { month: 'Jul', amount: 72000, orders: 25 },
];

const CATEGORY_DATA = [
  { name: 'Bananas', value: 45, color: '#10b981' }, 
  { name: 'Coffee', value: 25, color: '#3b82f6' },  
  { name: 'Spices', value: 20, color: '#f59e0b' },  
  { name: 'Exotic', value: 10, color: '#ec4899' },  
];

const INVENTORY_DATA = [
  { id: 1, name: 'G9 Cavendish Banana', stock: 1200, unit: 'kg', status: 'In Stock', price: 42 },
  { id: 2, name: 'Yelakki Banana', stock: 85, unit: 'kg', status: 'Low Stock', price: 65 },
  { id: 3, name: 'Robusta Coffee Beans', stock: 450, unit: 'kg', status: 'In Stock', price: 320 },
  { id: 4, name: 'Red Banana', stock: 0, unit: 'kg', status: 'Out of Stock', price: 55 },
  { id: 5, name: 'Green Cardamom', stock: 150, unit: 'kg', status: 'In Stock', price: 1200 },
];

const RECENT_ORDERS = [
  { id: 'ORD-7782', date: 'Today, 09:30 AM', items: '20x G9 Cavendish', status: 'Processing', amount: '₹ 8,500' },
  { id: 'ORD-7781', date: 'Yesterday', items: '50x Yelakki', status: 'Shipped', amount: '₹ 22,000' },
  { id: 'ORD-7779', date: 'Oct 24, 2024', items: '15x Robusta', status: 'Delivered', amount: '₹ 6,400' },
  { id: 'ORD-7775', date: 'Oct 20, 2024', items: '30x Red Banana', status: 'Delivered', amount: '₹ 14,200' },
  { id: 'ORD-7772', date: 'Oct 18, 2024', items: '10x Cardamom', status: 'Delivered', amount: '₹ 12,000' },
];

// --- Sub-Components ---

const Modal = ({ isOpen, onClose, title, children }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-xl font-bold text-slate-900">{title}</h3>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
          </div>
          <div className="p-6">
            {children}
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// --- Views ---

const DashboardView = ({ itemVariants, onOrderClick }) => (
  <div className="space-y-6">
    
    {/* Credit & Status Cards */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Credit Limit Card (Restored) */}
      <motion.div 
        variants={itemVariants} 
        className="bg-emerald-900 text-white p-6 rounded-3xl relative overflow-hidden shadow-xl shadow-emerald-900/20"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-emerald-200 text-xs font-bold uppercase tracking-wider mb-1">Available Credit</p>
              <h2 className="text-4xl font-black tracking-tight">₹ 45,000</h2>
            </div>
            <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm">
              <FileText size={24} className="text-emerald-100" />
            </div>
          </div>

          <div className="space-y-2 mt-6">
            <div className="flex justify-between text-xs font-medium text-emerald-100/80">
              <span>Used: ₹ 55,000</span>
              <span>Limit: ₹ 1,00,000</span>
            </div>
            <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '55%' }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="h-full bg-emerald-400" 
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Active Orders & Due */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6 lg:col-span-2">
          
          {/* Active Orders */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                  <div>
                      <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Active Orders</p>
                      <h3 className="text-3xl font-black text-slate-900 mt-1">3</h3>
                  </div>
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                      <Package size={24} />
                  </div>
              </div>
              <div className="flex gap-2">
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-1 rounded">2 In-Transit</span>
                  <span className="text-[10px] font-bold bg-amber-50 text-amber-700 px-2 py-1 rounded">1 Processing</span>
              </div>
          </div>

          {/* Total Due */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                  <div>
                      <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Pending Payment</p>
                      <h3 className="text-3xl font-black text-slate-900 mt-1">₹ 12,400</h3>
                  </div>
                  <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                      <AlertCircle size={24} />
                  </div>
              </div>
              <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold bg-rose-50 text-rose-700 px-2 py-1 rounded">Due in 3 Days</span>
                  <button className="text-xs font-bold text-slate-400 hover:text-slate-600 underline">Pay Now</button>
              </div>
          </div>
      </motion.div>
    </div>

    {/* Charts Section */}
    <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-72">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-slate-900">Purchase Trends</h3>
          <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold">
            <TrendingUp size={14} /> +12% this month
          </div>
        </div>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PURCHASE_HISTORY}>
              <defs>
                <linearGradient id="colorPurchases" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} tickFormatter={(value) => `₹${value/1000}k`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
                cursor={{ stroke: '#cbd5e1' }}
              />
              <Area type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorPurchases)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm h-72">
        <h3 className="font-bold text-slate-900 mb-6">Category Distribution</h3>
        <div className="h-52 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={CATEGORY_DATA}
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
              >
                {CATEGORY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-4 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase">Total</p>
            <p className="text-xl font-black text-slate-900">100%</p>
          </div>
        </div>
      </div>
    </motion.div>

    {/* Recent Orders Table */}
    <motion.div variants={itemVariants} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="font-bold text-slate-900">Recent Orders</h3>
        <button onClick={onOrderClick} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors">
          View All Orders <ChevronRight size={16} />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold tracking-wider border-b border-slate-100">
            <tr>
              <th className="p-5">Order ID</th>
              <th className="p-5">Items</th>
              <th className="p-5">Date</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {RECENT_ORDERS.slice(0, 3).map((order, i) => (
              <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-5 font-bold text-slate-900">{order.id}</td>
                <td className="p-5 font-medium text-slate-700">{order.items}</td>
                <td className="p-5 text-slate-500 flex items-center gap-2">
                  <Clock size={14} /> {order.date}
                </td>
                <td className="p-5">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                    order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                    order.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                    'bg-amber-50 text-amber-700 border-amber-100'
                  }`}>
                    {order.status === 'Delivered' && <CheckCircle2 size={12} />}
                    {order.status === 'Shipped' && <Truck size={12} />}
                    {order.status === 'Processing' && <Clock size={12} />}
                    {order.status}
                  </span>
                </td>
                <td className="p-5 text-right font-bold text-slate-900">{order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  </div>
);

const InventoryView = ({ onRestock }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-black text-slate-900">Inventory Status</h2>
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-50">
          <Filter size={16} /> Filter
        </button>
        <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
          <Plus size={16} /> Add Product
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="p-4 bg-emerald-100 text-emerald-600 rounded-2xl">
              <Package size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase">Total Products</p>
              <h3 className="text-2xl font-black text-slate-900">142</h3>
            </div>
         </div>
       </div>
       <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="p-4 bg-rose-100 text-rose-600 rounded-2xl">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase">Low Stock Alerts</p>
              <h3 className="text-2xl font-black text-slate-900">3 Items</h3>
            </div>
         </div>
       </div>
       <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl">
              <Truck size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase">In Transit</p>
              <h3 className="text-2xl font-black text-slate-900">250 kg</h3>
            </div>
         </div>
       </div>
    </div>

    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold tracking-wider border-b border-slate-100">
          <tr>
            <th className="p-5">Product Name</th>
            <th className="p-5">Current Stock</th>
            <th className="p-5">Price/Unit</th>
            <th className="p-5">Status</th>
            <th className="p-5 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {INVENTORY_DATA.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
              <td className="p-5 font-bold text-slate-900">{item.name}</td>
              <td className="p-5 font-medium text-slate-700">{item.stock} {item.unit}</td>
              <td className="p-5 font-medium text-slate-700">₹ {item.price}</td>
              <td className="p-5">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                  item.status === 'In Stock' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                  item.status === 'Low Stock' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                  'bg-rose-50 text-rose-700 border-rose-100'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    item.status === 'In Stock' ? 'bg-emerald-500' :
                    item.status === 'Low Stock' ? 'bg-amber-500' : 'bg-rose-500'
                  }`} />
                  {item.status}
                </span>
              </td>
              <td className="p-5 text-right">
                <button onClick={onRestock} className="text-emerald-600 hover:text-emerald-700 font-bold text-xs border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition-colors">
                  Restock
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
);

const OrdersView = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <h2 className="text-2xl font-black text-slate-900">Order History</h2>
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-bold tracking-wider border-b border-slate-100">
                <tr>
                <th className="p-5">Order ID</th>
                <th className="p-5">Items</th>
                <th className="p-5">Date</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-right">Amount</th>
                <th className="p-5"></th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
                {RECENT_ORDERS.map((order, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                    <td className="p-5 font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{order.id}</td>
                    <td className="p-5 font-medium text-slate-700">{order.items}</td>
                    <td className="p-5 text-slate-500 flex items-center gap-2">
                    <Clock size={14} /> {order.date}
                    </td>
                    <td className="p-5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                        order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                        order.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        'bg-amber-50 text-amber-700 border-amber-100'
                    }`}>
                        {order.status}
                    </span>
                    </td>
                    <td className="p-5 text-right font-black text-slate-900">{order.amount}</td>
                    <td className="p-5 text-right">
                    <button className="text-slate-300 group-hover:text-emerald-500 transition-colors">
                        <ChevronRight size={20} />
                    </button>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
        </div>
    </motion.div>
);

// --- Main Component ---

const DistributorDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOrderModalOpen, setOrderModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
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
      className="p-6 lg:p-8 min-h-screen bg-slate-50 font-sans text-slate-900"
    >
      <div className="max-w-7xl mx-auto w-full">
            
            {/* Header Section */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                <div>
                   {activeTab === 'dashboard' && (
                       <>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome, Fresh Fruits Ltd. 👋</h1>
                        <p className="text-slate-500 font-medium mt-1">Here's what's happening with your stock today.</p>
                       </>
                   )}
                   {activeTab !== 'dashboard' && (
                        <button 
                            onClick={() => setActiveTab('dashboard')}
                            className="text-slate-500 hover:text-slate-800 font-bold flex items-center gap-2 transition-colors"
                        >
                            <ChevronRight size={20} className="rotate-180" /> Back to Dashboard
                        </button>
                   )}
                </div>

                {activeTab === 'dashboard' && (
                    <div className="flex gap-3">
                        {/* <button 
                            onClick={() => setActiveTab('inventory')}
                            className="bg-white text-slate-600 border border-slate-200 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
                        >
                            <Package size={20} /> Inventory
                        </button> */}
                        <button 
                            onClick={() => setOrderModalOpen(true)}
                            className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center gap-2 active:scale-95"
                        >
                            <ShoppingCart size={20} /> Place New Order
                        </button>
                    </div>
                )}
            </motion.div>

            {/* Content Switcher */}
            <AnimatePresence mode="wait">
                {activeTab === 'dashboard' && (
                    <DashboardView key="dashboard" itemVariants={itemVariants} onOrderClick={() => setActiveTab('orders')} />
                )}
                {activeTab === 'inventory' && (
                    <InventoryView key="inventory" onRestock={() => setOrderModalOpen(true)} />
                )}
                {activeTab === 'orders' && (
                    <OrdersView key="orders" />
                )}
            </AnimatePresence>
      </div>

      {/* New Order Modal */}
      <Modal 
        isOpen={isOrderModalOpen} 
        onClose={() => setOrderModalOpen(false)}
        title="Create New Order"
      >
        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Select Product</label>
                <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500">
                    <option>G9 Cavendish Banana</option>
                    <option>Yelakki Banana</option>
                    <option>Robusta Coffee</option>
                </select>
            </div>
            <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Quantity (kg)</label>
                    <input type="number" defaultValue={100} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500" />
                </div>
                <div className="flex-1 space-y-2">
                    <label className="text-sm font-bold text-slate-700">Required By</label>
                    <input type="date" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500" />
                </div>
            </div>
            
            <div className="pt-4 flex justify-between items-center border-t border-slate-100 mt-4">
                <div>
                    <p className="text-xs text-slate-500 font-bold uppercase">Estimated Total</p>
                    <h3 className="text-xl font-black text-slate-900">₹ 4,200</h3>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setOrderModalOpen(false)} className="px-5 py-2.5 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
                    <button onClick={() => { setOrderModalOpen(false); alert("Order Placed Successfully!"); }} className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all active:scale-95">Confirm Order</button>
                </div>
            </div>
        </div>
      </Modal>

    </motion.div>
  );
};

export default DistributorDashboard;