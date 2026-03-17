import React, { useState } from 'react';
import { 
  RotateCcw, 
  UploadCloud, 
  AlertCircle, 
  CheckCircle2,
  Clock,
  X,
  ChevronDown,
  FileText,
  Package,
  ArrowRight,
  Filter,
  Search,
  MoreVertical,
  RefreshCw,
  Ban
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Mock Data ---
const RETURN_STATS = [
  { label: 'Total Returns', value: '12', subtext: 'This Month', icon: RotateCcw, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Pending Approval', value: '3', subtext: 'Avg. 24h wait', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Refunded Amount', value: '₹ 12,450', subtext: 'Processed', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Rejected Claims', value: '1', subtext: 'Policy Violation', icon: Ban, color: 'text-red-600', bg: 'bg-red-50' },
];

const RETURN_HISTORY = [
  { id: 'RET-2024-001', orderId: 'ORD-8821', date: 'Oct 26, 2024', item: 'G9 Cavendish', qty: 5, amount: 2150, status: 'Pending', reason: 'Damaged in Transit' },
  { id: 'RET-2024-002', orderId: 'ORD-8815', date: 'Oct 24, 2024', item: 'Robusta', qty: 20, amount: 8400, status: 'Approved', reason: 'Spoiled / Over-ripe' },
  { id: 'RET-2024-003', orderId: 'ORD-8800', date: 'Oct 15, 2024', item: 'Nendran', qty: 2, amount: 950, status: 'Rejected', reason: 'Ordered Wrong Item' },
  { id: 'RET-2024-004', orderId: 'ORD-8792', date: 'Oct 10, 2024', item: 'Yelakki', qty: 10, amount: 4500, status: 'Refunded', reason: 'Quality Issue' },
];

// --- Utility Components ---

const StatusBadge = ({ status }) => {
  const styles = {
    'Pending': 'bg-amber-100 text-amber-700 border-amber-200',
    'Approved': 'bg-blue-100 text-blue-700 border-blue-200',
    'Refunded': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Rejected': 'bg-red-100 text-red-700 border-red-200',
  };

  const icons = {
    'Pending': <Clock size={12} />,
    'Approved': <CheckCircle2 size={12} />,
    'Refunded': <RefreshCw size={12} />,
    'Rejected': <Ban size={12} />,
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wide border ${styles[status]}`}>
      {icons[status]} {status}
    </span>
  );
};

// --- Main Component ---

const DistributorReturns = () => {
  const [activeTab, setActiveTab] = useState('new');
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredHistory = RETURN_HISTORY.filter(item => 
    filterStatus === 'All' || item.status === filterStatus
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 lg:p-8 min-h-screen bg-slate-50 font-sans"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Returns & Claims</h1>
            <p className="text-slate-500 font-medium mt-1">Manage RMA requests and track refund status.</p>
          </div>
          <div className="flex p-1 bg-white rounded-xl border border-slate-200 shadow-sm">
            {['new', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                  activeTab === tab 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tab === 'new' ? <><FileText size={16}/> New Request</> : <><Clock size={16}/> History</>}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {RETURN_STATS.map((stat, i) => (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              key={stat.label} 
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={22} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">{stat.label}</p>
                <h3 className="text-xl font-black text-slate-900">{stat.value}</h3>
                <p className="text-xs font-medium text-slate-400 mt-1">{stat.subtext}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === 'new' ? (
            <motion.div 
              key="new"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-xl font-black text-slate-900">Submit New Claim</h2>
                <p className="text-slate-500 text-sm font-medium mt-1">Please provide details about the defective items.</p>
              </div>
              
              <div className="p-6 md:p-8">
                <form className="space-y-8">
                  {/* Order Details Section */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">1</span>
                      Select Order Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-8">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Order ID</label>
                        <div className="relative">
                            <select className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold text-slate-700 appearance-none transition-all cursor-pointer">
                                <option>Select Order...</option>
                                <option>ORD-8821 (Oct 26)</option>
                                <option>ORD-8819 (Oct 25)</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Product</label>
                        <div className="relative">
                            <select className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold text-slate-700 appearance-none transition-all cursor-pointer">
                                <option>Select Item...</option>
                                <option>G9 Cavendish (20 Crates)</option>
                                <option>Yelakki (50 Crates)</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Issue Details Section */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">2</span>
                      Issue Description
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-8">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Quantity to Return</label>
                        <div className="relative">
                          <input type="number" placeholder="0" className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold text-slate-700" />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">Crates</span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Reason Code</label>
                        <div className="relative">
                            <select className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-bold text-slate-700 appearance-none transition-all cursor-pointer">
                                <option>Damaged in Transit</option>
                                <option>Spoiled / Over-ripe</option>
                                <option>Quality Issue</option>
                                <option>Wrong Item Sent</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Additional Comments</label>
                        <textarea placeholder="Describe the issue in detail..." className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium text-slate-700 min-h-[100px] resize-none"></textarea>
                      </div>
                    </div>
                  </div>

                  {/* Upload Section */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">3</span>
                      Evidence
                    </h3>
                    <div className="pl-8">
                      <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-emerald-400 transition-all cursor-pointer group bg-slate-50/30">
                          <div className="bg-white p-4 rounded-full mb-3 shadow-sm group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                              <UploadCloud className="text-slate-400 group-hover:text-emerald-600" size={28} />
                          </div>
                          <p className="text-sm font-bold text-slate-600 group-hover:text-emerald-700 transition-colors">Drag & drop photos here or click to browse</p>
                          <p className="text-xs text-slate-400 mt-1 font-medium">Supported: JPG, PNG (Max 5MB)</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 pl-8">
                      <button className="w-full md:w-auto px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all active:scale-95 flex items-center justify-center gap-2">
                          <RotateCcw size={20} /> Submit Return Request
                      </button>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex gap-1 overflow-x-auto w-full md:w-auto p-1">
                  {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                        filterStatus === status 
                          ? 'bg-slate-100 text-slate-900' 
                          : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <div className="relative w-full md:w-64 pr-2">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                   <input 
                     type="text" 
                     placeholder="Search ID..." 
                     className="pl-9 pr-4 py-2 w-full bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                   />
                </div>
              </div>

              {/* List */}
              <div className="space-y-4">
                {filteredHistory.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                          <Package size={24} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-black text-slate-900 text-lg">{item.id}</h3>
                            <StatusBadge status={item.status} />
                          </div>
                          <div className="text-sm font-medium text-slate-500 flex flex-wrap gap-x-4 gap-y-1">
                            <span className="flex items-center gap-1"><Clock size={14}/> {item.date}</span>
                            <span className="flex items-center gap-1"><FileText size={14}/> Ref: {item.orderId}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                         <div className="font-black text-slate-900 text-xl">₹ {item.amount.toLocaleString()}</div>
                         <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Refund Est.</div>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                      <div className="flex items-center gap-3 w-full md:w-auto">
                        <span className="px-3 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-xs font-bold border border-slate-100">
                          {item.qty} Crates
                        </span>
                        <span className="text-slate-300 font-bold">•</span>
                        <span className="text-sm font-bold text-slate-700">{item.item}</span>
                        <span className="text-slate-300 font-bold">•</span>
                        <span className="text-sm font-medium text-slate-500 italic">{item.reason}</span>
                      </div>
                      <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors">
                        View Details <ArrowRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
                
                {filteredHistory.length === 0 && (
                   <div className="text-center py-12">
                     <p className="text-slate-400 font-medium">No return requests found.</p>
                   </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default DistributorReturns;