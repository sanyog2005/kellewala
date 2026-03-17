import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Download, 
  Search, 
  Calendar,
  DollarSign,
  Filter,
  CreditCard,
  LayoutGrid,
  List as ListIcon,
  ChevronDown,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  ArrowUpDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Mock Data ---
const INVOICES = [
  { id: 'INV-2023-001', orderId: 'ORD-8821', date: 'Oct 26, 2024', dueDate: 'Nov 26, 2024', amount: 8500, status: 'Unpaid', client: 'Fresh Mart' },
  { id: 'INV-2023-002', orderId: 'ORD-8819', date: 'Oct 25, 2024', dueDate: 'Nov 25, 2024', amount: 22000, status: 'Paid', client: 'Organic Grocers' },
  { id: 'INV-2023-003', orderId: 'ORD-8815', date: 'Oct 24, 2024', dueDate: 'Nov 24, 2024', amount: 6400, status: 'Paid', client: 'City Supermarket' },
  { id: 'INV-2023-004', orderId: 'ORD-8790', date: 'Oct 10, 2024', dueDate: 'Oct 20, 2024', amount: 15300, status: 'Overdue', client: 'Juice Bar Ltd' },
  { id: 'INV-2023-005', orderId: 'ORD-8785', date: 'Oct 05, 2024', dueDate: 'Oct 15, 2024', amount: 4200, status: 'Overdue', client: 'Daily Needs' },
  { id: 'INV-2023-006', orderId: 'ORD-8760', date: 'Sep 28, 2024', dueDate: 'Oct 28, 2024', amount: 11000, status: 'Paid', client: 'Fresh Mart' },
];

const FINANCIAL_STATS = [
  { label: 'Total Invoiced', amount: '₹ 67,400', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%' },
  { label: 'Paid', amount: '₹ 39,400', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 'Good' },
  { label: 'Outstanding', amount: '₹ 8,500', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Due Soon' },
  { label: 'Overdue', amount: '₹ 19,500', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50', trend: 'Action Needed' },
];

// --- Utility Components ---

const StatusBadge = ({ status }) => {
  const styles = {
    'Paid': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Unpaid': 'bg-amber-100 text-amber-700 border-amber-200',
    'Overdue': 'bg-red-100 text-red-700 border-red-200',
  };

  const icons = {
    'Paid': <CheckCircle2 size={12} />,
    'Unpaid': <Clock size={12} />,
    'Overdue': <AlertCircle size={12} />,
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wide border ${styles[status]}`}>
      {icons[status]} {status}
    </span>
  );
};

// --- Main Component ---

const DistributorInvoices = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInvoices = useMemo(() => {
    return INVOICES.filter(inv => {
      const matchesSearch = inv.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            inv.client.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'All' || inv.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, filterStatus]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 lg:p-8 min-h-screen bg-slate-50 font-sans"
    >
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Financials</h1>
          <p className="text-slate-500 font-medium mt-1">Track payments, download invoices, and manage cash flow.</p>
        </div>
        <div className="flex gap-3">
           <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm flex items-center gap-2">
            <Download size={18} /> Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {FINANCIAL_STATS.map((stat, i) => (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            key={stat.label} 
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded bg-slate-50 text-slate-500`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-900">{stat.amount}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-t-3xl border border-slate-200 border-b-0 p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Status Tabs */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-full md:w-auto overflow-x-auto">
          {['All', 'Paid', 'Unpaid', 'Overdue'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterStatus(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                filterStatus === tab 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search & View Toggle */}
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search ID or Client..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>
          <div className="flex border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-1 gap-1 shrink-0">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <ListIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-b-3xl border border-slate-200 shadow-sm min-h-[400px] p-6">
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filteredInvoices.map((inv) => (
                <InvoiceCard key={inv.id} invoice={inv} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-x-auto"
            >
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-black tracking-wider rounded-lg">
                  <tr>
                    <th className="p-4 rounded-l-xl">Invoice Details</th>
                    <th className="p-4">Date Issue</th>
                    <th className="p-4">Due Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4 rounded-r-xl text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredInvoices.map((inv) => (
                    <InvoiceRow key={inv.id} invoice={inv} />
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {filteredInvoices.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <FileText size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No invoices found</h3>
            <p className="text-slate-500 text-sm">Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- Sub-Components ---

const InvoiceCard = ({ invoice }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4, boxShadow: "0 12px 24px -10px rgba(0,0,0,0.1)" }}
      className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm transition-all group relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors">
            <FileText size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900">{invoice.id}</h3>
            <p className="text-xs font-bold text-slate-400">{invoice.client}</p>
          </div>
        </div>
        <StatusBadge status={invoice.status} />
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
           <span className="text-slate-500 font-medium">Order Ref</span>
           <span className="font-bold text-slate-700">{invoice.orderId}</span>
        </div>
        <div className="flex justify-between text-sm">
           <span className="text-slate-500 font-medium">Issued</span>
           <span className="font-bold text-slate-700">{invoice.date}</span>
        </div>
        <div className="flex justify-between text-sm pt-3 border-t border-slate-100">
           <span className="text-slate-500 font-medium">Due Date</span>
           <span className={`font-bold ${invoice.status === 'Overdue' ? 'text-red-600' : 'text-slate-900'}`}>
             {invoice.dueDate}
           </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Total Amount</span>
          <span className="text-xl font-black text-slate-900">₹ {invoice.amount.toLocaleString()}</span>
        </div>
        
        {invoice.status !== 'Paid' ? (
           <button className="px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2">
             Pay Now <ArrowUpRight size={14} />
           </button>
        ) : (
          <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all border border-transparent hover:border-emerald-100">
            <Download size={20} />
          </button>
        )}
      </div>
    </motion.div>
  );
};

const InvoiceRow = ({ invoice }) => {
  return (
    <motion.tr 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="group hover:bg-slate-50/80 transition-colors"
    >
      <td className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
            <FileText size={18} />
          </div>
          <div>
            <span className="font-bold text-slate-900 block">{invoice.id}</span>
            <span className="text-xs text-slate-400 font-bold">Ref: {invoice.orderId}</span>
          </div>
        </div>
      </td>
      <td className="p-4 text-slate-500 font-medium">
        {invoice.date}
      </td>
      <td className="p-4 font-bold text-slate-700">
         <span className={invoice.status === 'Overdue' ? 'text-red-600' : ''}>{invoice.dueDate}</span>
      </td>
      <td className="p-4">
        <StatusBadge status={invoice.status} />
      </td>
      <td className="p-4 text-right font-black text-slate-900">
        ₹ {invoice.amount.toLocaleString()}
      </td>
      <td className="p-4 text-center">
        <div className="flex items-center justify-center gap-2">
          {invoice.status !== 'Paid' && (
             <button className="text-slate-400 hover:text-slate-900 hover:bg-white p-2 rounded-lg transition-all" title="Pay Now">
               <CreditCard size={18} />
             </button>
          )}
          <button className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg transition-all" title="Download PDF">
            <Download size={18} />
          </button>
          <button className="text-slate-300 hover:text-slate-600 p-2 rounded-lg transition-all">
            <MoreVertical size={18} />
          </button>
        </div>
      </td>
    </motion.tr>
  );
};

export default DistributorInvoices;