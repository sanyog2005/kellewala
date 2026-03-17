import React, { useState, useMemo } from 'react';
import { 
  Package, 
  ArrowRight, 
  Thermometer, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  X,
  TrendingDown,
  LayoutGrid,
  List,
  MapPin,
  Truck,
  RotateCcw,
  Ban,
  MoreHorizontal,
  Box,
  Calendar,
  Edit2, 
  Save,
  Settings // Added Settings Icon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Components ---

const Badge = ({ children, colorClass, icon: Icon }) => (
  <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 w-fit border ${colorClass}`}>
    {Icon && <Icon size={12} strokeWidth={3} />}
    {children}
  </span>
);

const ProgressBar = ({ stage }) => {
  const steps = { 'RAW': 1, 'RIPENING': 2, 'RIPE': 3, 'SOLD': 4, 'RETURNED': 0, 'WASTED': 0 };
  const current = steps[stage] || 0;
  
  if (current === 0) return null;

  return (
    <div className="flex gap-1.5 h-1.5 w-28 mt-2.5">
      {[1, 2, 3].map(step => (
        <div key={step} className="h-full rounded-full flex-1 bg-slate-100 overflow-hidden">
            {step <= current && (
                <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.5, delay: step * 0.2 }}
                    className={`h-full w-full ${step === 3 ? 'bg-green-500' : step === 2 ? 'bg-indigo-500' : 'bg-slate-400'}`}
                />
            )}
        </div>
      ))}
    </div>
  );
};

// --- Configuration Modal Component ---
const SettingsModal = ({ isOpen, onClose, config, setConfig }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('varieties');
  const [newItem, setNewItem] = useState('');

  const addItem = (key) => {
    if (newItem.trim()) {
      setConfig({ ...config, [key]: [...config[key], newItem.trim()] });
      setNewItem('');
    }
  };

  const removeItem = (key, itemToRemove) => {
    setConfig({ ...config, [key]: config[key].filter(item => item !== itemToRemove) });
  };

  const renderList = (key, title) => (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input 
          type="text" 
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder={`Add new ${title}...`}
          className="flex-1 p-2 border-2 border-slate-200 rounded-lg outline-none focus:border-indigo-500 text-sm font-medium"
          onKeyDown={(e) => e.key === 'Enter' && addItem(key)}
        />
        <button 
          onClick={() => addItem(key)}
          className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
        {config[key].map((item, idx) => (
          <div key={idx} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
            <span className="text-sm font-bold text-slate-700">{item}</span>
            <button onClick={() => removeItem(key, item)} className="text-slate-400 hover:text-red-500 transition-colors">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Settings size={20} className="text-indigo-600" /> Settings
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 bg-white p-2 rounded-full hover:bg-slate-100 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl">
            {['varieties', 'warehouses', 'grades'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'varieties' && renderList('varieties', 'Variety')}
          {activeTab === 'warehouses' && renderList('warehouses', 'Warehouse')}
          {activeTab === 'grades' && renderList('grades', 'Grade')}
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Component ---

const Inventory = () => {
  // State
  const [viewMode, setViewMode] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Configuration State
  const [config, setConfig] = useState({
    varieties: ['G9 Cavendish', 'Yelakki', 'Robusta', 'Red Banana', 'Nendran'],
    warehouses: ['Main Hub', 'Cold Storage 1', 'Annex'],
    grades: ['A', 'B', 'C']
  });

  // Filters
  const [filterStage, setFilterStage] = useState('ALL');
  const [filterGrade, setFilterGrade] = useState('ALL');
  const [filterWarehouse, setFilterWarehouse] = useState('ALL');

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false); // Settings modal state
  const [currentBatch, setCurrentBatch] = useState(null);
  const [moveModal, setMoveModal] = useState({ isOpen: false, batch: null });
  
  // Data
  const [batches, setBatches] = useState([
    { id: 'B-101', item: 'G9 Cavendish', qty: 50, stage: 'RAW', grade: 'A', warehouse: 'Main Hub', location: 'Rack A1', date: '2023-10-25', temp: '20°C', alerts: [] },
    { id: 'B-102', item: 'G9 Cavendish', qty: 30, stage: 'RIPENING', grade: 'B', warehouse: 'Cold Storage 1', location: 'Room 2', date: '2023-10-24', temp: '18°C', alerts: ['Temp High'] },
    { id: 'B-103', item: 'Yelakki', qty: 20, stage: 'RIPE', grade: 'A', warehouse: 'Main Hub', location: 'Dispatch Bay', date: '2023-10-20', temp: '22°C', alerts: [] },
    { id: 'B-104', item: 'Red Banana', qty: 15, stage: 'RAW', grade: 'A', warehouse: 'Annex', location: 'Rack A3', date: '2023-10-26', temp: '20°C', alerts: [] },
    { id: 'B-105', item: 'Robusta', qty: 45, stage: 'RIPENING', grade: 'C', warehouse: 'Cold Storage 1', location: 'Room 1', date: '2023-10-23', temp: '16°C', alerts: [] },
    { id: 'B-106', item: 'Nendran', qty: 10, stage: 'SOLD', grade: 'A', warehouse: 'Main Hub', location: 'Client', date: '2023-10-18', temp: '-', alerts: [] },
  ]);

  // Derived Stats
  const stats = useMemo(() => {
    const totalCrates = batches.filter(b => ['RAW', 'RIPENING', 'RIPE'].includes(b.stage)).reduce((acc, b) => acc + b.qty, 0);
    const ripening = batches.filter(b => b.stage === 'RIPENING').length;
    const ready = batches.filter(b => b.stage === 'RIPE').length;
    const wasted = batches.filter(b => b.stage === 'WASTED').reduce((acc, b) => acc + b.qty, 0);
    return { totalCrates, ripening, ready, wasted };
  }, [batches]);

  // Actions
  const initiateMove = (batch) => {
    setMoveModal({ isOpen: true, batch });
  };

  const confirmMove = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newStage = formData.get('stage');
    const newLocation = formData.get('location');
    const batchId = moveModal.batch.id;

    setBatches(batches.map(b => 
      b.id === batchId ? { ...b, stage: newStage, location: newLocation } : b
    ));
    setMoveModal({ isOpen: false, batch: null });
  };

  const markStatus = (id, status) => {
    const reason = status === 'WASTED' || status === 'RETURNED' ? prompt(`Enter reason for marking as ${status}:`) : null;
    if ((status === 'WASTED' || status === 'RETURNED') && !reason) return;

    setBatches(batches.map(b => 
      b.id === id ? { 
        ...b, 
        stage: status, 
        location: status === 'SOLD' ? 'Dispatched' : status === 'RETURNED' ? 'Returns Bay' : 'Dump',
        alerts: reason ? [...b.alerts, `${status}: ${reason}`] : b.alerts 
      } : b
    ));
  };

  const openAddModal = () => {
    setCurrentBatch(null);
    setIsModalOpen(true);
  };

  const openEditModal = (batch) => {
    setCurrentBatch(batch);
    setIsModalOpen(true);
  };

  const handleSaveBatch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const batchData = {
      id: currentBatch ? currentBatch.id : `B-${100 + batches.length + 1}`,
      item: formData.get('item'),
      qty: parseInt(formData.get('qty')),
      stage: currentBatch ? currentBatch.stage : 'RAW',
      grade: formData.get('grade'),
      warehouse: formData.get('warehouse'),
      location: formData.get('location'),
      date: currentBatch ? currentBatch.date : new Date().toISOString().split('T')[0],
      temp: currentBatch ? currentBatch.temp : 'Ambient',
      alerts: currentBatch ? currentBatch.alerts : []
    };

    if (currentBatch) {
      setBatches(batches.map(b => b.id === batchData.id ? batchData : b));
    } else {
      setBatches([...batches, batchData]);
    }
    setIsModalOpen(false);
  };

  const getBadgeStyle = (stage) => {
    switch(stage) {
      case 'RAW': return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'RIPENING': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'RIPE': return 'bg-green-50 text-green-700 border-green-200';
      case 'SOLD': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'RETURNED': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'WASTED': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredBatches = batches.filter(b => {
    const matchesSearch = b.item.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = filterStage === 'ALL' || b.stage === filterStage;
    const matchesGrade = filterGrade === 'ALL' || b.grade === filterGrade;
    const matchesWarehouse = filterWarehouse === 'ALL' || b.warehouse === filterWarehouse;
    return matchesSearch && matchesStage && matchesGrade && matchesWarehouse;
  });

  // Animation Variants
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
      
      {/* Header Section */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6"
      >
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3 text-slate-900 tracking-tight">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
                <Package size={24} /> 
            </div>
            Stock Management
          </h1>
          <p className="text-slate-500 font-medium mt-1 ml-14">Track inventory, locations, and ripening lifecycles.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="bg-white hover:bg-slate-50 text-slate-600 px-4 py-3 rounded-xl flex items-center gap-2 shadow-sm border border-slate-200 transition-all font-bold"
          >
            <Settings size={20} /> Settings
          </button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openAddModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-200 transition-all font-bold"
          >
            <Plus size={20} /> New Batch
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Active Stock</p>
                <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.totalCrates} <span className="text-sm font-bold text-slate-400">Crates</span></h3>
             </div>
             <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                <Box size={24} />
             </div>
          </div>
          <div className="mt-4 text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg w-fit">Raw • Ripening • Ripe</div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Ripening Rooms</p>
                <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.ripening} <span className="text-sm font-bold text-slate-400">Batches</span></h3>
             </div>
             <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <Thermometer size={24} />
             </div>
          </div>
          <div className="mt-4 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg w-fit">Processing</div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Ready for Sale</p>
                <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.ready} <span className="text-sm font-bold text-slate-400">Batches</span></h3>
             </div>
             <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                <CheckCircle2 size={24} />
             </div>
          </div>
          <div className="mt-4 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">Dispatch Immediately</div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-500 text-xs font-black uppercase tracking-wider">Total Wastage</p>
                <h3 className="text-3xl font-black text-slate-900 mt-2 tracking-tight">{stats.wasted} <span className="text-sm font-bold text-slate-400">Crates</span></h3>
             </div>
             <div className="p-3 bg-red-50 text-red-600 rounded-2xl">
                <Trash2 size={24} />
             </div>
          </div>
          <div className="mt-4 text-xs font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg w-fit">Requires Audit</div>
        </motion.div>
      </motion.div>

      {/* Controls & Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col xl:flex-row gap-4 justify-between items-center"
      >
        {/* Search */}
        <div className="relative flex-1 w-full xl:w-auto p-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search ID, Variety..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 pr-4 py-3 w-full bg-slate-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium text-slate-700 placeholder-slate-400 transition-all hover:bg-slate-100"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 items-center w-full xl:w-auto p-1">
          <div className="flex items-center gap-2 border border-slate-200 px-3 py-2.5 rounded-xl bg-white hover:border-slate-300 transition-colors">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Stage</span>
            <select 
              className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer"
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
            >
              <option value="ALL">All</option>
              <option value="RAW">Raw</option>
              <option value="RIPENING">Ripening</option>
              <option value="RIPE">Ripe</option>
              <option value="SOLD">Sold</option>
              <option value="RETURNED">Returned</option>
              <option value="WASTED">Wasted</option>
            </select>
          </div>

          <div className="flex items-center gap-2 border border-slate-200 px-3 py-2.5 rounded-xl bg-white hover:border-slate-300 transition-colors">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Grade</span>
            <select 
              className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer"
              value={filterGrade}
              onChange={(e) => setFilterGrade(e.target.value)}
            >
              <option value="ALL">All</option>
              {config.grades.map(grade => (
                <option key={grade} value={grade}>Grade {grade}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 border border-slate-200 px-3 py-2.5 rounded-xl bg-white hover:border-slate-300 transition-colors">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Warehouse</span>
            <select 
              className="bg-transparent text-sm font-bold text-slate-700 focus:outline-none cursor-pointer"
              value={filterWarehouse}
              onChange={(e) => setFilterWarehouse(e.target.value)}
            >
              <option value="ALL">All Locations</option>
              {config.warehouses.map(wh => (
                <option key={wh} value={wh}>{wh}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-1 ml-2">
            <button onClick={() => setViewMode('list')} className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-700 shadow-sm' : 'text-slate-400 hover:bg-slate-50'}`}>
              <List size={20} strokeWidth={2.5} />
            </button>
            <button onClick={() => setViewMode('grid')} className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-700 shadow-sm' : 'text-slate-400 hover:bg-slate-50'}`}>
              <LayoutGrid size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Content Area */}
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
                    <th className="p-5">Batch Info</th>
                    <th className="p-5">Warehouse & Location</th>
                    <th className="p-5">Qty & Grade</th>
                    <th className="p-5">Stage</th>
                    <th className="p-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBatches.map((batch) => (
                    <motion.tr 
                        key={batch.id} 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="p-5">
                        <div className="font-bold text-indigo-600 text-xs bg-indigo-50 w-fit px-2 py-0.5 rounded mb-1">{batch.id}</div>
                        <div className="font-black text-slate-900 text-base">{batch.item}</div>
                        <div className="text-xs font-medium text-slate-400 flex items-center gap-1 mt-1">
                            <Calendar size={10} /> {batch.date}
                        </div>
                      </td>
                      <td className="p-5">
                        <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
                            <MapPin size={16} className="text-slate-400"/> {batch.warehouse}
                        </div>
                        <div className="text-xs font-medium text-slate-500 pl-6 mt-1">
                          Location: <span className="font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{batch.location}</span>
                        </div>
                        {batch.temp !== '-' && (
                            <div className="text-xs font-medium text-slate-500 pl-6 mt-1 flex items-center gap-1">
                                <Thermometer size={10} /> {batch.temp}
                            </div>
                        )}
                      </td>
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <span className="font-black text-slate-800 text-xl">{batch.qty}</span>
                          <Badge colorClass="bg-slate-100 text-slate-600 border-slate-200">Grade {batch.grade}</Badge>
                        </div>
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col items-start gap-1">
                          <Badge 
                            colorClass={getBadgeStyle(batch.stage)} 
                            icon={batch.stage === 'RIPENING' ? Thermometer : batch.stage === 'SOLD' ? Truck : batch.stage === 'RIPE' ? CheckCircle2 : null}
                          >
                            {batch.stage}
                          </Badge>
                          <ProgressBar stage={batch.stage} />
                        </div>
                        {batch.alerts.length > 0 && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                            className="mt-2 text-[10px] font-bold text-red-600 flex items-center gap-1 bg-red-50 px-2 py-1 rounded"
                          >
                            <AlertCircle size={12} /> {batch.alerts[0]}
                          </motion.div>
                        )}
                      </td>
                      <td className="p-5">
                        <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                          
                          {['RAW', 'RIPENING', 'RIPE'].includes(batch.stage) && (
                            <button 
                              onClick={() => openEditModal(batch)}
                              className="p-2.5 bg-white text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors border border-slate-200"
                              title="Edit Details"
                            >
                              <Edit2 size={18} strokeWidth={2.5} />
                            </button>
                          )}

                          {['RAW', 'RIPENING', 'RIPE'].includes(batch.stage) && (
                            <>
                              <button 
                                onClick={() => initiateMove(batch)}
                                className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors border border-indigo-100"
                                title="Move / Change Stage"
                              >
                                <ArrowRight size={18} strokeWidth={2.5} />
                              </button>
                              
                              {batch.stage === 'RIPE' && (
                                <button 
                                  onClick={() => markStatus(batch.id, 'SOLD')}
                                  className="p-2.5 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors border border-green-100"
                                  title="Mark Sold"
                                >
                                  <Truck size={18} strokeWidth={2.5} />
                                </button>
                              )}

                              <div className="relative group/more">
                                <button className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors">
                                  <MoreHorizontal size={18} />
                                </button>
                                <div className="absolute right-0 top-full mt-2 w-40 bg-white shadow-xl border border-slate-100 rounded-xl py-1.5 hidden group-hover/more:block z-10 overflow-hidden">
                                  <button 
                                    onClick={() => markStatus(batch.id, 'RETURNED')}
                                    className="w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-slate-50 text-slate-700 flex items-center gap-2 transition-colors"
                                  >
                                    <RotateCcw size={14} /> Returned
                                  </button>
                                  <button 
                                    onClick={() => markStatus(batch.id, 'WASTED')}
                                    className="w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-red-50 text-red-600 flex items-center gap-2 transition-colors"
                                  >
                                    <Ban size={14} /> Wasted
                                  </button>
                                </div>
                              </div>
                            </>
                          )}
                          {!['RAW', 'RIPENING', 'RIPE'].includes(batch.stage) && (
                             <span className="text-xs font-bold text-slate-300 italic px-3">Archived</span>
                          )}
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
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
             {filteredBatches.map(batch => (
                <div key={batch.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative">
                    {['RAW', 'RIPENING', 'RIPE'].includes(batch.stage) && (
                      <button 
                        onClick={() => openEditModal(batch)}
                        className="absolute top-4 right-4 p-2 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                    )}

                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <span className="text-[10px] font-black uppercase text-indigo-500 bg-indigo-50 px-2 py-1 rounded">{batch.id}</span>
                            <h3 className="text-lg font-black text-slate-900 mt-2">{batch.item}</h3>
                        </div>
                        <Badge colorClass={getBadgeStyle(batch.stage)}>{batch.stage}</Badge>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium">Quantity</span>
                            <span className="font-bold text-slate-900">{batch.qty} Crates</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium">Location</span>
                            <span className="font-bold text-slate-900 flex items-center gap-1"><MapPin size={14} /> {batch.location}</span>
                        </div>
                        <ProgressBar stage={batch.stage} />
                    </div>

                    <button 
                        onClick={() => initiateMove(batch)}
                        className="w-full py-3 bg-slate-50 hover:bg-indigo-50 text-indigo-700 font-bold rounded-xl transition-colors border border-slate-100 hover:border-indigo-100 flex items-center justify-center gap-2"
                    >
                        Manage Stock <ArrowRight size={16} />
                    </button>
                </div>
             ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ADD / EDIT BATCH MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-xl font-black text-slate-900">
                  {currentBatch ? `Edit Batch: ${currentBatch.id}` : 'Inbound Stock Entry'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-white p-2 rounded-full hover:bg-slate-100 transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSaveBatch} className="p-8 space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Fruit Variety</label>
                    <select 
                      name="item" 
                      defaultValue={currentBatch?.item}
                      className="w-full border-2 border-slate-200 rounded-xl p-3 bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none font-medium transition-all"
                    >
                      {config.varieties.map(v => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Quantity (Crates)</label>
                    <input 
                      required 
                      type="number" 
                      name="qty" 
                      min="1" 
                      defaultValue={currentBatch?.qty}
                      className="w-full border-2 border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 font-bold transition-all" 
                      placeholder="0" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Quality Grade</label>
                    <select 
                      name="grade" 
                      defaultValue={currentBatch?.grade}
                      className="w-full border-2 border-slate-200 rounded-xl p-3 bg-white outline-none focus:border-indigo-500 font-medium transition-all"
                    >
                      {config.grades.map(g => (
                        <option key={g} value={g}>Grade {g}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Warehouse</label>
                    <select 
                      name="warehouse" 
                      defaultValue={currentBatch?.warehouse}
                      className="w-full border-2 border-slate-200 rounded-xl p-3 bg-white outline-none focus:border-indigo-500 font-medium transition-all"
                    >
                      {config.warehouses.map(w => (
                        <option key={w} value={w}>{w}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Initial Location</label>
                    <input 
                      required 
                      type="text" 
                      name="location" 
                      defaultValue={currentBatch?.location}
                      className="w-full border-2 border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 font-medium transition-all" 
                      placeholder="e.g. Rack A1" 
                    />
                  </div>
                </div>
                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3.5 border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2">
                    {currentBatch ? <Save size={18} /> : <Plus size={18} />}
                    {currentBatch ? 'Save Changes' : 'Add Stock'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- SETTINGS MODAL --- */}
      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal 
            isOpen={isSettingsOpen} 
            onClose={() => setIsSettingsOpen(false)} 
            config={config} 
            setConfig={setConfig} 
          />
        )}
      </AnimatePresence>

      {/* --- MOVE STOCK MODAL --- */}
      <AnimatePresence>
        {moveModal.isOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-lg font-black text-slate-900">Move Stock: <span className="text-indigo-600">{moveModal.batch.id}</span></h2>
                <p className="text-xs font-medium text-slate-500 mt-1">Update    stage and physical location tracking.</p>
              </div>
              <form onSubmit={confirmMove} className="p-8 space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">Target Stage</label>
                  <select name="stage" defaultValue={moveModal.batch.stage === 'RAW' ? 'RIPENING' : moveModal.batch.stage === 'RIPENING' ? 'RIPE' : 'RIPE'} className="w-full border-2 border-slate-200 rounded-xl p-3 bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none font-medium transition-all">
                    <option value="RAW" disabled={moveModal.batch.stage !== 'RAW'}>Raw (Storage)</option>
                    <option value="RIPENING">Ripening (Chamber)</option>
                    <option value="RIPE">Ripe (Ready for Sale)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">New Location (Room / Shelf / Bay)</label>
                  <input required type="text" name="location" defaultValue={moveModal.batch.stage === 'RAW' ? 'Room 1' : 'Dispatch Bay'} className="w-full border-2 border-slate-200 rounded-xl p-3 outline-none focus:border-indigo-500 font-medium transition-all" placeholder="e.g. Room 2 or Shelf B4" />
                </div>
                
                <div className="bg-blue-50 p-4 rounded-xl flex gap-3 items-start border border-blue-100">
                  <MapPin className="text-blue-500 shrink-0 mt-0.5" size={18} />
                  <div className="text-xs text-blue-800">
                    <p className="font-bold uppercase tracking-wide mb-1">Current Location</p>
                    <p className="font-medium text-sm">{moveModal.batch.warehouse} - {moveModal.batch.location}</p>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setMoveModal({ isOpen: false, batch: null })} className="flex-1 py-3.5 border-2 border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95">Confirm Move</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Inventory;