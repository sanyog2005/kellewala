import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  ShieldCheck, 
  ShieldAlert, 
  MoreVertical, 
  Phone, 
  FileText, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  X,
  Check,
  Ban,
  LayoutGrid,
  List,
  MessageCircle,
  Briefcase,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Components ---

const StatusBadge = ({ status }) => {
  const styles = {
    'ACTIVE': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'BLOCKED': 'bg-red-100 text-red-800 border-red-200',
    'VERIFIED': 'bg-blue-100 text-blue-800 border-blue-200',
    'PENDING': 'bg-amber-100 text-amber-800 border-amber-200',
  };

  const icon = {
    'VERIFIED': <ShieldCheck size={14} />,
    'PENDING': <ShieldAlert size={14} />,
    'ACTIVE': <Check size={14} />,
    'BLOCKED': <Ban size={14} />
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 w-fit border ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {icon[status]} {status}
    </span>
  );
};

const CreditBar = ({ used, limit }) => {
  const percentage = Math.min((used / limit) * 100, 100);
  let color = 'bg-emerald-500';
  if (percentage > 75) color = 'bg-amber-500';
  if (percentage > 90) color = 'bg-red-500';
  
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-500 font-bold">Credit Used</span>
        <span className={`font-black ${percentage > 90 ? 'text-red-600' : 'text-slate-700'}`}>{percentage.toFixed(0)}%</span>
      </div>
      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "circOut" }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
};

// --- Main Component ---

const Distributors = () => {
  // State
  const [viewMode, setViewMode] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [ledgerModal, setLedgerModal] = useState({ isOpen: false, user: null });

  // Mock Data
  const [users, setUsers] = useState([
    { id: 1, name: 'Raju Fruits', location: 'City Market', phone: '9876543210', limit: 50000, outstanding: 48000, kyc: 'VERIFIED', status: 'ACTIVE', lastTxn: '2 days ago' },
    { id: 2, name: 'Metro Traders', location: 'Industrial Area', phone: '9123456789', limit: 100000, outstanding: 12000, kyc: 'VERIFIED', status: 'ACTIVE', lastTxn: 'Today' },
    { id: 3, name: 'New Age Vendors', location: 'South Zone', phone: '8899776655', limit: 20000, outstanding: 25000, kyc: 'PENDING', status: 'BLOCKED', lastTxn: '1 week ago' },
    { id: 4, name: 'Fresh Basket', location: 'North Zone', phone: '7766554433', limit: 75000, outstanding: 0, kyc: 'VERIFIED', status: 'ACTIVE', lastTxn: 'Yesterday' },
  ]);

  // Mock Ledger Data
  const ledgerEntries = [
    { id: 'TXN-001', date: '2023-10-25', type: 'INVOICE', desc: 'Order #ORD-882 (G9 Banana)', amount: 12500, debit: true },
    { id: 'TXN-002', date: '2023-10-26', type: 'PAYMENT', desc: 'UPI Payment Received', amount: 5000, debit: false },
    { id: 'TXN-003', date: '2023-10-27', type: 'INVOICE', desc: 'Order #ORD-890 (Yelakki)', amount: 8000, debit: true },
  ];

  // Derived Stats
  const stats = useMemo(() => {
    const totalOutstanding = users.reduce((acc, u) => acc + u.outstanding, 0);
    const activeUsers = users.filter(u => u.status === 'ACTIVE').length;
    const highRisk = users.filter(u => (u.outstanding / u.limit) > 0.9).length;
    return { totalOutstanding, activeUsers, highRisk };
  }, [users]);

  // Actions
  const handleAddUser = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newUser = {
      id: users.length + 1,
      name: formData.get('name'),
      location: formData.get('location'),
      phone: formData.get('phone'),
      limit: parseInt(formData.get('limit')),
      outstanding: 0,
      kyc: 'PENDING',
      status: 'ACTIVE',
      lastTxn: 'Just now'
    };
    setUsers([...users, newUser]);
    setIsAddModalOpen(false);
  };

  const toggleStatus = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE' } : u));
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.phone.includes(searchTerm);
    const matchesStatus = filterStatus === 'ALL' || u.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-6 lg:p-8">
      
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6"
      >
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3 text-slate-900 tracking-tight">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
                <Briefcase size={24} /> 
            </div>
            Distributors
          </h1>
          <p className="text-slate-500 font-medium mt-1 ml-14">Manage partners, credit limits, and collections.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all font-bold"
        >
          <Plus size={20} /> Onboard Distributor
        </motion.button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Total Outstanding</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">₹ {stats.totalOutstanding.toLocaleString()}</h3>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
              <TrendingUp size={24} />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-red-600 font-bold bg-red-50 px-3 py-1.5 rounded-lg w-fit">
            <AlertTriangle size={14} /> Market Credit Exposure
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Active Distributors</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.activeUsers} <span className="text-lg font-bold text-slate-400">/ {users.length}</span></h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
              <Users size={24} />
            </div>
          </div>
          <div className="mt-4 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">
             95% Activity Rate
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-xs font-black uppercase tracking-wider">High Risk Accounts</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.highRisk} <span className="text-lg font-bold text-slate-400">Alerts</span></h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
              <ShieldAlert size={24} />
            </div>
          </div>
          <div className="mt-4 text-xs text-amber-700 font-bold bg-amber-50 px-3 py-1.5 rounded-lg w-fit">
             &gt;90% Credit Utilized
          </div>
        </motion.div>
      </motion.div>

      {/* Filters & Toolbar */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 justify-between items-center"
      >
        <div className="flex items-center gap-2 w-full md:w-auto p-1">
          <div className="relative flex-1 md:w-72 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search Name or Phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 w-full bg-transparent outline-none font-medium text-slate-700 placeholder-slate-400"
            />
          </div>
          <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block"></div>
          <select 
            className="border-none bg-transparent text-sm font-bold text-slate-600 outline-none cursor-pointer hover:text-indigo-600 transition-colors"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="BLOCKED">Blocked</option>
          </select>
        </div>
        
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
          <button onClick={() => setViewMode('list')} className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}>
            <List size={20} strokeWidth={2.5} />
          </button>
          <button onClick={() => setViewMode('grid')} className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}>
            <LayoutGrid size={20} strokeWidth={2.5} />
          </button>
        </div>
      </motion.div>

      {/* Data View */}
      <AnimatePresence mode='wait'>
        {viewMode === 'list' ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-black tracking-wider">
                  <tr>
                    <th className="p-5">Distributor Details</th>
                    <th className="p-5">Credit Health</th>
                    <th className="p-5">Outstanding</th>
                    <th className="p-5">Compliance</th>
                    <th className="p-5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((user) => (
                    <motion.tr 
                      key={user.id} 
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-lg shadow-sm">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-base">{user.name}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                              <Phone size={12} /> {user.phone}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 w-64">
                        <CreditBar used={user.outstanding} limit={user.limit} />
                        <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">Limit: ₹ {user.limit.toLocaleString()}</div>
                      </td>
                      <td className="p-5">
                        <div className={`text-lg font-black ${user.outstanding > user.limit ? 'text-red-600' : 'text-slate-900'}`}>
                          ₹ {user.outstanding.toLocaleString()}
                        </div>
                        {user.outstanding > 0 && <div className="text-xs font-medium text-slate-400">Last: {user.lastTxn}</div>}
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col gap-2 items-start">
                          <StatusBadge status={user.kyc} />
                          <StatusBadge status={user.status} />
                        </div>
                      </td>
                      <td className="p-5">
                        <div className="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={() => setLedgerModal({ isOpen: true, user })}
                            className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors" 
                            title="View Ledger"
                          >
                            <FileText size={20} />
                          </button>
                          <a 
                            href={`https://wa.me/91${user.phone}`} target="_blank" rel="noreferrer"
                            className="p-2 text-slate-500 hover:text-green-600 hover:bg-green-50 rounded-xl transition-colors"
                            title="WhatsApp"
                          >
                            <MessageCircle size={20} />
                          </a>
                          <div className="relative group/menu">
                            <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl">
                              <MoreVertical size={20} />
                            </button>
                            <div className="absolute right-0 top-full mt-1 w-40 bg-white shadow-xl border border-slate-100 rounded-xl py-1 hidden group-hover/menu:block z-10 overflow-hidden">
                              <button 
                                onClick={() => toggleStatus(user.id)}
                                className={`w-full text-left px-4 py-3 text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors ${user.status === 'ACTIVE' ? 'text-red-600' : 'text-green-600'}`}
                              >
                                {user.status === 'ACTIVE' ? <Ban size={14} /> : <Check size={14} />}
                                {user.status === 'ACTIVE' ? 'Block Account' : 'Activate Account'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="grid"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredUsers.map(user => (
               <motion.div 
                 key={user.id} 
                 whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                 className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative transition-all group"
               >
                 <div className="flex justify-between items-start mb-6">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl shadow-inner">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-indigo-600 transition-colors">{user.name}</h3>
                        <div className="flex items-center gap-1 text-xs font-medium text-slate-500 mt-1">
                           <MapPin size={12} /> {user.location}
                        </div>
                      </div>
                   </div>
                   <div className="bg-slate-50 p-1.5 rounded-lg">
                      <MoreVertical size={18} className="text-slate-400" />
                   </div>
                 </div>
                 
                 <div className="mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                   <div className="flex justify-between items-end mb-3">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Outstanding</p>
                        <p className={`text-xl font-black ${user.outstanding > user.limit ? 'text-red-600' : 'text-slate-900'}`}>₹ {user.outstanding.toLocaleString()}</p>
                      </div>
                      <StatusBadge status={user.status} />
                   </div>
                   <CreditBar used={user.outstanding} limit={user.limit} />
                 </div>

                 <div className="flex gap-3">
                    <button onClick={() => setLedgerModal({ isOpen: true, user })} className="flex-1 py-3 text-sm font-bold text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors flex items-center justify-center gap-2">
                      <FileText size={16} /> Ledger
                    </button>
                    <button className="px-4 py-3 text-slate-500 bg-white border-2 border-slate-100 rounded-xl hover:bg-slate-50 hover:border-slate-200 transition-colors">
                      <Phone size={18} />
                    </button>
                 </div>
               </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ADD DISTRIBUTOR MODAL --- */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-xl font-black text-slate-800">Onboard New Distributor</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-white p-2 rounded-full hover:bg-slate-100 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleAddUser} className="p-8 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Business Name</label>
                  <input required name="name" type="text" className="w-full border-2 border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium transition-all" placeholder="e.g. Raju Fruits" />
                </div>
                <div className="grid grid-cols-2 gap-5">
                    <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Phone Number</label>
                    <input required name="phone" type="tel" className="w-full border-2 border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium transition-all" placeholder="98765 43210" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Location / Zone</label>
                    <input required name="location" type="text" className="w-full border-2 border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-medium transition-all" placeholder="e.g. South Market" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Credit Limit (₹)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-400 font-bold">₹</span>
                    <input required name="limit" type="number" className="w-full border-2 border-slate-200 rounded-xl pl-8 p-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold text-lg transition-all" placeholder="50000" />
                  </div>
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3.5 border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95">Create Account</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- LEDGER MODAL --- */}
      <AnimatePresence>
        {ledgerModal.isOpen && ledgerModal.user && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
                <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                  <div>
                    <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                      <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                          <FileText size={20} /> 
                      </div>
                      Ledger: {ledgerModal.user.name}
                    </h2>
                    <p className="text-sm font-medium text-slate-500 mt-1 ml-11">Current Balance: <span className="font-bold text-slate-900">₹ {ledgerModal.user.outstanding.toLocaleString()}</span></p>
                  </div>
                  <button onClick={() => setLedgerModal({ isOpen: false, user: null })} className="text-slate-400 hover:text-slate-600 bg-white p-2 rounded-full hover:bg-slate-100 transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-0 overflow-y-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-100 text-xs text-slate-500 uppercase font-bold sticky top-0">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4 text-right">Debit</th>
                      <th className="px-6 py-4 text-right">Credit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                     {ledgerEntries.map((txn) => (
                       <tr key={txn.id} className="hover:bg-slate-50 transition-colors">
                         <td className="px-6 py-4 text-slate-500 font-medium">{txn.date}</td>
                         <td className="px-6 py-4">
                           <div className="font-bold text-slate-800">{txn.desc}</div>
                           <div className="text-xs text-slate-400 font-medium mt-0.5">{txn.type} • {txn.id}</div>
                         </td>
                         <td className="px-6 py-4 text-right font-bold text-red-600">
                           {txn.debit ? `₹ ${txn.amount.toLocaleString()}` : '-'}
                         </td>
                         <td className="px-6 py-4 text-right font-bold text-emerald-600">
                           {!txn.debit ? `₹ ${txn.amount.toLocaleString()}` : '-'}
                         </td>
                       </tr>
                     ))}
                  </tbody>
                </table>
              </div>
              
              <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                 <button className="text-indigo-600 font-bold text-sm hover:text-indigo-700 flex items-center gap-1 hover:gap-2 transition-all">
                    Download Full Statement <ChevronRight size={16} />
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
 
export default Distributors;