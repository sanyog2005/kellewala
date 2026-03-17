import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  Download,
  Calendar,
  ChevronLeft,
  ArrowUpDown,
  Package,
  TrendingUp,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const ORDERS = [
  { id: 'ORD-8821', date: 'Today, 10:30 AM', customer: 'Fresh Mart', items: '20x G9 Cavendish', amount: 8500, status: 'Processing' },
  { id: 'ORD-8819', date: 'Yesterday, 4:15 PM', customer: 'Organic Grocers', items: '50x Yelakki', amount: 22000, status: 'Shipped' },
  { id: 'ORD-8815', date: 'Oct 24, 2024', customer: 'City Supermarket', items: '15x Robusta', amount: 6400, status: 'Delivered' },
  { id: 'ORD-8802', date: 'Oct 20, 2024', customer: 'Juice Bar Ltd', items: '30x Red Banana', amount: 14200, status: 'Cancelled' },
  { id: 'ORD-8799', date: 'Oct 19, 2024', customer: 'Daily Needs', items: '100x Poovan', amount: 35000, status: 'Delivered' },
];

const STATS = [
  { label: 'Total Revenue', value: '₹ 86,100', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Pending Orders', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'In Transit', value: '5', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Total Orders', value: '1,284', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const DistributorOrders = () => {
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');

  const toggleSelectAll = () => {
    if (selectedOrders.length === ORDERS.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(ORDERS.map(o => o.id));
    }
  };

  const toggleSelectOrder = (id) => {
    if (selectedOrders.includes(id)) {
      setSelectedOrders(selectedOrders.filter(o => o !== id));
    } else {
      setSelectedOrders([...selectedOrders, id]);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-emerald-100/50 text-emerald-700 border-emerald-200 ring-emerald-500/20';
      case 'Shipped': return 'bg-blue-100/50 text-blue-700 border-blue-200 ring-blue-500/20';
      case 'Processing': return 'bg-amber-100/50 text-amber-700 border-amber-200 ring-amber-500/20';
      case 'Cancelled': return 'bg-red-100/50 text-red-700 border-red-200 ring-red-500/20';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <CheckCircle2 size={14} />;
      case 'Shipped': return <Truck size={14} />;
      case 'Processing': return <Clock size={14} />;
      case 'Cancelled': return <AlertCircle size={14} />;
      default: return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 lg:p-8 min-h-screen bg-slate-50 font-sans"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Order Management</h1>
          <p className="text-slate-500 font-medium mt-1">Manage shipments and track revenue.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-slate-600 font-bold hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center gap-2 shadow-sm">
            <Download size={18} /> <span className="hidden sm:inline">Export Report</span>
          </button>
          <button className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2">
             + New Order
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, i) => (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters & Toolbar */}
      <div className="bg-white rounded-t-3xl border border-slate-200 border-b-0 p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search orders, customers..." 
            className="pl-10 pr-4 py-2.5 w-full bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>
        
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 text-sm font-bold hover:bg-slate-50 whitespace-nowrap">
            <Filter size={16} /> Filter: {filterStatus}
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 text-sm font-bold hover:bg-slate-50 whitespace-nowrap">
            <Calendar size={16} /> Date Range
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-b-3xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-200 text-xs uppercase text-slate-500 font-black tracking-wider">
              <tr>
                <th className="p-5 w-12">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    onChange={toggleSelectAll}
                    checked={selectedOrders.length === ORDERS.length && ORDERS.length > 0}
                  />
                </th>
                <th className="p-5 cursor-pointer hover:text-slate-700 group flex items-center gap-1">
                  Order ID <ArrowUpDown size={12} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                </th>
                <th className="p-5">Details</th>
                <th className="p-5">Date</th>
                <th className="p-5 text-right">Amount</th>
                <th className="p-5 text-center">Status</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {ORDERS.map((order, i) => (
                <motion.tr 
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group transition-colors ${selectedOrders.includes(order.id) ? 'bg-emerald-50/30' : 'hover:bg-slate-50/80'}`}
                >
                  <td className="p-5">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => toggleSelectOrder(order.id)}
                    />
                  </td>
                  <td className="p-5 font-bold text-slate-700">
                    {order.id}
                    <div className="text-xs font-normal text-slate-400 mt-0.5 md:hidden">{order.date}</div>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                        <Package size={20} />
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block">{order.items}</span>
                        <span className="text-slate-500 text-xs block">{order.customer}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-5 text-slate-500 font-medium">
                    {order.date}
                  </td>
                  <td className="p-5 font-black text-slate-900 text-right">
                    ₹ {order.amount.toLocaleString()}
                  </td>
                  <td className="p-5 text-center">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide border ring-1 ${getStatusStyle(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                        <Download size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          
          {/* Pagination Footer */}
          <div className="p-5 border-t border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-sm text-slate-500 font-medium">Showing <span className="font-bold text-slate-900">1-5</span> of <span className="font-bold text-slate-900">1,284</span> results</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-slate-200 bg-white rounded-lg text-slate-600 text-sm font-bold hover:bg-slate-50 disabled:opacity-50">Previous</button>
              <button className="px-4 py-2 border border-slate-200 bg-white rounded-lg text-slate-600 text-sm font-bold hover:bg-slate-50">Next</button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DistributorOrders;