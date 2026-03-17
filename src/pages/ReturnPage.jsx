import React, { useState, useMemo } from 'react';
import { 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  FileText, 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp,
  Eye,
  Download,
  User,
  Package,
  DollarSign,
  Inbox,
  Trash2,
  Archive,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Initial Mock Data ---
const INITIAL_REQUESTS = [
  { 
    id: 'REQ-9901', 
    distributor: 'Ramesh Fruits - Delhi', 
    distributorId: 'DIST-001',
    date: 'Oct 26, 2024', 
    item: 'G9 Cavendish', 
    qty: 50, 
    amount: 22500, 
    reason: 'Quality Issue', 
    defect: 'Undersized / Small',
    requestedAction: 'Scrap',
    proofImages: 3,
    status: 'Pending' 
  },
  { 
    id: 'REQ-9902', 
    distributor: 'Kisan Mandi - Agra', 
    distributorId: 'DIST-045',
    date: 'Oct 25, 2024', 
    item: 'Robusta', 
    qty: 10, 
    amount: 4500, 
    reason: 'Unsold Return', 
    defect: 'None',
    requestedAction: 'Restock',
    proofImages: 0,
    status: 'Pending' 
  },
  { 
    id: 'REQ-9903', 
    distributor: 'Fresh Bazaar - Noida', 
    distributorId: 'DIST-012',
    date: 'Oct 25, 2024', 
    item: 'Nendran', 
    qty: 5, 
    amount: 2100, 
    reason: 'Damaged in Transit', 
    defect: 'Crushed Crates',
    requestedAction: 'Scrap',
    proofImages: 2,
    status: 'Pending' 
  },
];

const INITIAL_HISTORY = [
  { id: 'REQ-8801', distributor: 'Raju Mart', date: 'Oct 20', item: 'Yelakki', qty: 100, status: 'Approved', amount: 45000, action: 'Restocked' },
  { id: 'REQ-8802', distributor: 'City Fruits', date: 'Oct 19', item: 'G9', qty: 20, status: 'Rejected', amount: 9000, action: 'None' },
];

const ReturnsPage = () => {
  const [activeTab, setActiveTab] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  // State for Data
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  
  // State for Admin decisions (Action overrides per request ID)
  const [adminActions, setAdminActions] = useState({});

  // --- Logic: Derived Statistics ---
  const stats = useMemo(() => {
    const totalRefunded = history
      .filter(h => h.status === 'Approved')
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    const totalScrapped = history
      .filter(h => h.action === 'Scrapped')
      .reduce((acc, curr) => acc + curr.qty, 0);

    const totalRestocked = history
      .filter(h => h.action === 'Restocked')
      .reduce((acc, curr) => acc + curr.qty, 0);

    return [
      { label: 'Action Required', value: requests.length.toString(), subtext: 'Pending Requests', icon: Inbox, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Total Refunded', value: `₹ ${(totalRefunded/100000).toFixed(2)}L`, subtext: 'Processed Total', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: 'Stock Write-off', value: totalScrapped.toString(), subtext: 'Units Scrapped', icon: Trash2, color: 'text-red-600', bg: 'bg-red-50' },
      { label: 'Restocked', value: totalRestocked.toString(), subtext: 'Units Recovered', icon: Archive, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];
  }, [requests, history]);

  // --- Logic: Handlers ---
  
  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleActionChange = (id, action) => {
    setAdminActions(prev => ({ ...prev, [id]: action }));
  };

  const processRequest = (id, status) => {
    const request = requests.find(r => r.id === id);
    if (!request) return;

    // Determine final stock action
    // Use admin selection if exists, otherwise default to what distributor requested (if Approved) or None (if Rejected)
    let finalAction = adminActions[id] || request.requestedAction;
    if (status === 'Rejected') finalAction = 'None';
    
    // Map 'Scrap' -> 'Scrapped', 'Restock' -> 'Restocked' for history consistency
    if (finalAction === 'Scrap') finalAction = 'Scrapped';
    if (finalAction === 'Restock') finalAction = 'Restocked';

    const newHistoryItem = {
      ...request,
      status: status,
      action: finalAction,
      date: 'Today' // In real app use new Date()
    };

    // Move item
    setHistory([newHistoryItem, ...history]);
    setRequests(requests.filter(r => r.id !== id));
    setExpandedId(null); // Close card
  };

  // --- Filtering ---
  const filteredRequests = requests.filter(req => 
    req.distributor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredHistory = history.filter(req => 
    req.distributor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-slate-50 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Returns Management</h1>
            <p className="text-slate-500 font-medium mt-1">Review claims, approve refunds, and adjust inventory.</p>
          </div>
          <div className="flex p-1 bg-white rounded-xl border border-slate-200 shadow-sm">
            {['pending', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                  activeTab === tab 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {tab === 'pending' ? 'Inbox (Needs Action)' : 'Processed History'}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <div key={stat.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={22} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">{stat.label}</p>
                <h3 className="text-xl font-black text-slate-900">{stat.value}</h3>
                <p className="text-xs font-medium text-slate-400 mt-1">{stat.subtext}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="flex justify-between items-center mb-6">
            <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search by Distributor or ID..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
            </div>
        </div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'pending' ? (
            <motion.div
              key="pending"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
               {filteredRequests.length === 0 && (
                 <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed">
                    <p className="text-slate-400 font-medium">No pending requests found.</p>
                 </div>
               )}
              {filteredRequests.map((req) => (
                <RequestCard 
                    key={req.id} 
                    data={req} 
                    isExpanded={expandedId === req.id} 
                    onToggle={() => toggleExpand(req.id)}
                    // Pass down state for action override
                    selectedAction={adminActions[req.id] || req.requestedAction} 
                    onActionChange={(action) => handleActionChange(req.id, action)}
                    onProcess={processRequest}
                />
              ))}
            </motion.div>
          ) : (
            <HistoryTable data={filteredHistory} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- Component: Request Card (The Core Admin Interface) ---
const RequestCard = ({ data, isExpanded, onToggle, selectedAction, onActionChange, onProcess }) => {
  return (
    <div className={`bg-white border transition-all duration-300 overflow-hidden ${isExpanded ? 'rounded-3xl border-blue-200 shadow-lg ring-4 ring-blue-50' : 'rounded-xl border-slate-200 hover:border-slate-300 shadow-sm'}`}>
      
      {/* Card Header (Always Visible) */}
      <div 
        onClick={onToggle}
        className="p-5 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white"
      >
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">
                {data.distributor.charAt(0)}
            </div>
            <div>
                <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900">{data.distributor}</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500">{data.id}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500 mt-0.5">
                    <span className="flex items-center gap-1"><Clock size={12}/> {data.date}</span>
                    <span>•</span>
                    <span className="font-medium text-slate-700">{data.item} ({data.qty} Crates)</span>
                </div>
            </div>
        </div>

        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
            <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Refund Amount</p>
                <p className="text-lg font-black text-slate-900">₹ {data.amount.toLocaleString()}</p>
            </div>
            <button className={`p-2 rounded-full transition-colors ${isExpanded ? 'bg-slate-100 text-slate-900' : 'text-slate-400 hover:bg-slate-50'}`}>
                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
        </div>
      </div>

      {/* Expanded Details Area */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-100 bg-slate-50/50"
          >
            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Col 1: Details */}
                <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Return Context</h4>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-slate-500">Reason Code</span>
                            <span className="font-medium text-slate-900">{data.reason}</span>
                        </div>
                        {data.defect && (
                            <div className="flex justify-between">
                                <span className="text-slate-500">Defect Detail</span>
                                <span className="font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded">{data.defect}</span>
                            </div>
                        )}
                        <div className="flex justify-between">
                            <span className="text-slate-500">Distributor Req.</span>
                            <span className={`font-bold ${data.requestedAction === 'Restock' ? 'text-green-600' : 'text-red-600'}`}>
                                {data.requestedAction}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Col 2: Evidence */}
                <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Evidence Provided</h4>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 h-full flex flex-col justify-center items-center gap-3 min-h-[120px]">
                        {data.proofImages > 0 ? (
                            <>
                                <div className="flex -space-x-2">
                                    {[...Array(data.proofImages)].map((_, i) => (
                                        <div key={i} className="w-10 h-10 rounded-lg bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-xs font-bold text-slate-500">
                                            Img {i+1}
                                        </div>
                                    ))}
                                </div>
                                <button className="text-sm font-bold text-blue-600 hover:underline flex items-center gap-1">
                                    <Eye size={14} /> View {data.proofImages} Attachments
                                </button>
                            </>
                        ) : (
                            <div className="text-slate-400 text-sm flex items-center gap-2 italic">
                                <AlertTriangle size={16} /> No images uploaded
                            </div>
                        )}
                    </div>
                </div>

                {/* Col 3: Admin Action */}
                <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Admin Decision</h4>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4 shadow-sm">
                        
                        {/* Stock Override Toggle */}
                        <div>
                            <label className="text-xs font-bold text-slate-700 mb-2 block">Confirm Inventory Action</label>
                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                <button 
                                    onClick={() => onActionChange('Scrap')}
                                    className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${
                                        selectedAction === 'Scrap' 
                                        ? 'bg-white shadow text-red-700' 
                                        : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    Scrap (Loss)
                                </button>
                                <button 
                                    onClick={() => onActionChange('Restock')}
                                    className={`flex-1 py-1.5 text-xs font-bold rounded transition-all ${
                                        selectedAction === 'Restock' 
                                        ? 'bg-white shadow text-green-700' 
                                        : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    Restock
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button 
                                onClick={(e) => { e.stopPropagation(); onProcess(data.id, 'Approved'); }}
                                className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-bold shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 transition-colors active:scale-95"
                            >
                                <CheckCircle2 size={16} /> Approve
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); onProcess(data.id, 'Rejected'); }}
                                className="flex-1 py-2.5 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-colors active:scale-95"
                            >
                                <XCircle size={16} /> Reject
                            </button>
                        </div>
                    </div>
                </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Component: History Table ---
const HistoryTable = ({ data }) => (
    <motion.div 
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
    >
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                        {['Request ID', 'Distributor', 'Date', 'Details', 'Action Taken', 'Refund', 'Status'].map(head => (
                            <th key={head} className="px-6 py-4 font-bold text-slate-500 uppercase text-xs tracking-wider">{head}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {data.length === 0 && (
                        <tr><td colSpan="7" className="p-8 text-center text-slate-400">No history available</td></tr>
                    )}
                    {data.map(row => (
                        <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4 font-medium text-blue-600">{row.id}</td>
                            <td className="px-6 py-4 font-bold text-slate-700">{row.distributor}</td>
                            <td className="px-6 py-4 text-slate-500">{row.date}</td>
                            <td className="px-6 py-4">
                                <span className="font-medium">{row.qty} x {row.item}</span>
                            </td>
                            <td className="px-6 py-4">
                                {row.action !== 'None' ? (
                                    <span className={`text-xs font-bold px-2 py-1 rounded border ${row.action === 'Restocked' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                                        {row.action}
                                    </span>
                                ) : (
                                    <span className="text-slate-400">-</span>
                                )}
                            </td>
                            <td className="px-6 py-4 font-mono font-bold text-slate-800">
                                {row.status === 'Approved' ? `₹${row.amount.toLocaleString()}` : <span className="text-slate-300 strike-through">₹{row.amount.toLocaleString()}</span>}
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                                    row.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                    {row.status === 'Approved' ? <CheckCircle2 size={12}/> : <XCircle size={12}/>}
                                    {row.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </motion.div>
);

export default ReturnsPage;