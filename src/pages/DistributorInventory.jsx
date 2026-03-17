import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  Calendar,
  MoreHorizontal,
  Box,
  AlertTriangle,
  TrendingUp,
  MapPin,
  LayoutGrid,
  List as ListIcon,
  Download,
  Plus,
  ArrowUpDown,
  ChevronDown,
  RefreshCw,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Mock Data ---
const INVENTORY_DATA = [
  { id: 'B-1055', variety: 'G9 Cavendish', qty: 120, capacity: 200, received: '2025-10-26', status: 'In Stock', grade: 'A', warehouse: 'Main Store', price: 450 },
  { id: 'B-1052', variety: 'Yelakki', qty: 45, capacity: 150, received: '2025-10-25', status: 'Low Stock', grade: 'A+', warehouse: 'Shelf B2', price: 680 },
  { id: 'B-1048', variety: 'Robusta', qty: 180, capacity: 200, received: '2025-10-24', status: 'In Stock', grade: 'B', warehouse: 'Cold Room', price: 320 },
  { id: 'B-1040', variety: 'Red Banana', qty: 0, capacity: 100, received: '2025-10-20', status: 'Out of Stock', grade: 'A', warehouse: '-', price: 550 },
  { id: 'B-1038', variety: 'Nendran', qty: 60, capacity: 120, received: '2025-10-18', status: 'In Stock', grade: 'A', warehouse: 'Main Store', price: 490 },
  { id: 'B-1035', variety: 'Poovan', qty: 15, capacity: 100, received: '2025-10-15', status: 'Critical', grade: 'B+', warehouse: 'Shelf A1', price: 380 },
  { id: 'B-1031', variety: 'Rasthali', qty: 95, capacity: 100, received: '2025-10-27', status: 'In Stock', grade: 'A', warehouse: 'Main Store', price: 520 },
];

const STATS = [
  { label: 'Total Stock', value: '515', unit: 'Crates', icon: Box, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%' },
  { label: 'Inventory Value', value: '₹ 2.4L', unit: 'Approx', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+5%' },
  { label: 'Low Stock', value: '2', unit: 'Alerts', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Needs Action' },
  { label: 'Recent Arrival', value: '24h', unit: 'Ago', icon: History, color: 'text-purple-600', bg: 'bg-purple-50', trend: 'Updated' },
];

// --- Utility Components ---

const StatusBadge = ({ status }) => {
  const styles = {
    'In Stock': 'bg-emerald-100/60 text-emerald-700 border-emerald-200',
    'Low Stock': 'bg-amber-100/60 text-amber-700 border-amber-200',
    'Critical': 'bg-orange-100/60 text-orange-700 border-orange-200',
    'Out of Stock': 'bg-slate-100/80 text-slate-500 border-slate-200',
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wide border ${styles[status] || styles['In Stock']}`}>
      {status}
    </span>
  );
};

const GradeBadge = ({ grade }) => (
  <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold">
    <span>Grade</span>
    <span className="bg-white px-1.5 rounded border border-slate-200 text-slate-900 shadow-sm">{grade}</span>
  </div>
);

const ProgressBar = ({ current, max, colorClass }) => {
  const percentage = Math.min((current / max) * 100, 100);
  return (
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <div 
        className={`h-full ${colorClass} transition-all duration-500 ease-out`} 
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

// --- Main Component ---

const DistributorInventory = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  // Filtering Logic
  const filteredData = INVENTORY_DATA.filter(item => {
    const matchesSearch = item.variety.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'All' || 
                       (activeTab === 'Low Stock' && (item.status === 'Low Stock' || item.status === 'Critical' || item.status === 'Out of Stock')) ||
                       (activeTab === 'Main Store' && item.warehouse === 'Main Store');
    return matchesSearch && matchesTab;
  });

  // Sorting Logic
  const sortedData = React.useMemo(() => {
    let sortableItems = [...filteredData];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50 font-sans p-6 lg:p-8"
    >
      
      {/* --- Top Header --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Inventory Management</h1>
          <p className="text-slate-500 font-medium mt-1">Real-time stock levels across all warehouses.</p>
        </div>
        {/* <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm flex items-center gap-2">
            <Download size={18} /> <span className="hidden sm:inline">Export CSV</span>
          </button>
          <button className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2">
            <Plus size={18} strokeWidth={3} /> Request Stock
          </button>
        </div> */}
      </div>

      {/* --- Stats Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((stat, i) => (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            key={stat.label} 
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
          >
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
              <div className="flex items-baseline gap-1">
                <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
                <span className="text-xs font-bold text-slate-400">{stat.unit}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 ${stat.trend.includes('+') ? 'text-emerald-600' : 'text-slate-600'}`}>
                {stat.trend}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- Controls & Filters --- */}
      <div className="bg-white rounded-t-3xl border border-slate-200 border-b-0 p-5 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-full md:w-auto">
          {['All', 'Low Stock', 'Main Store'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search variety..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <div className="flex border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-1 gap-1">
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

      {/* --- Content Area --- */}
      <div className="bg-white rounded-b-3xl border border-slate-200 shadow-sm min-h-[400px] p-6 relative overflow-hidden">
        {sortedData.length === 0 ? (
           <div className="text-center py-20">
             <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
               <Package size={32} />
             </div>
             <h3 className="text-lg font-bold text-slate-900">No items found</h3>
             <p className="text-slate-500 text-sm">Try adjusting your search or filters.</p>
           </div>
        ) : (
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div 
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {sortedData.map((item) => (
                  <InventoryCard key={item.id} item={item} />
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
                      <th className="p-4 rounded-l-xl cursor-pointer hover:bg-slate-100" onClick={() => requestSort('variety')}>
                        <div className="flex items-center gap-2">Variety <ArrowUpDown size={12}/></div>
                      </th>
                      <th className="p-4">Status</th>
                      <th className="p-4 cursor-pointer hover:bg-slate-100" onClick={() => requestSort('qty')}>
                         <div className="flex items-center gap-2">Stock Level <ArrowUpDown size={12}/></div>
                      </th>
                      <th className="p-4">Location</th>
                      <th className="p-4">Date Received</th>
                      <th className="p-4 rounded-r-xl text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-slate-100">
                    {sortedData.map((item) => (
                      <InventoryRow key={item.id} item={item} />
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
};

// --- Sub-Components ---

const InventoryCard = ({ item }) => {
  const stockPercentage = (item.qty / item.capacity) * 100;
  let barColor = 'bg-emerald-500';
  if (stockPercentage < 30) barColor = 'bg-amber-500';
  if (stockPercentage === 0) barColor = 'bg-slate-300';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4, boxShadow: "0 12px 24px -10px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-2xl border border-slate-200 p-5 group transition-all"
    >
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <StatusBadge status={item.status} />
        <button className="text-slate-300 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-50">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Main Info */}
      <div className="flex items-start gap-4 mb-6">
        <div className="h-14 w-14 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shadow-inner border border-slate-100 shrink-0">
          🍌
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-900 leading-tight group-hover:text-emerald-700 transition-colors cursor-pointer">{item.variety}</h3>
          <p className="text-xs font-bold text-slate-400 mt-1">ID: {item.id}</p>
        </div>
      </div>

      {/* Stock Meter */}
      <div className="mb-5">
        <div className="flex justify-between text-xs font-bold text-slate-500 mb-1.5">
          <span>{item.qty} / {item.capacity} Crates</span>
          <span className={stockPercentage < 30 ? 'text-amber-600' : 'text-emerald-600'}>
            {Math.round(stockPercentage)}% Full
          </span>
        </div>
        <ProgressBar current={item.qty} max={item.capacity} colorClass={barColor} />
      </div>

      {/* Footer Details */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
          <span className="text-slate-400 font-bold block mb-0.5">Location</span>
          <span className="text-slate-700 font-bold flex items-center gap-1">
             <MapPin size={12} /> {item.warehouse}
          </span>
        </div>
        <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
          <span className="text-slate-400 font-bold block mb-0.5">Received</span>
          <span className="text-slate-700 font-bold flex items-center gap-1">
             <Calendar size={12} /> {item.received}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const InventoryRow = ({ item }) => {
  const stockPercentage = (item.qty / item.capacity) * 100;
  let barColor = 'bg-emerald-500';
  if (stockPercentage < 30) barColor = 'bg-amber-500';
  if (stockPercentage === 0) barColor = 'bg-slate-300';

  return (
    <motion.tr 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="group hover:bg-slate-50/80 transition-colors"
    >
      <td className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-lg shrink-0">
            🍌
          </div>
          <div>
            <span className="font-bold text-slate-900 block">{item.variety}</span>
            <span className="text-xs text-slate-400 font-bold">{item.id}</span>
          </div>
        </div>
      </td>
      <td className="p-4">
        <StatusBadge status={item.status} />
      </td>
      <td className="p-4 min-w-[150px]">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-black text-slate-900">{item.qty}</span>
          <span className="text-xs font-bold text-slate-400">/ {item.capacity}</span>
        </div>
        <ProgressBar current={item.qty} max={item.capacity} colorClass={barColor} />
      </td>
      <td className="p-4 text-slate-600 font-bold text-sm">
        {item.warehouse}
      </td>
      <td className="p-4 text-slate-500 font-medium text-sm">
        {item.received}
      </td>
      <td className="p-4 text-right">
        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
          <MoreHorizontal size={18} />
        </button>
      </td>
    </motion.tr>
  );
};

export default DistributorInventory;