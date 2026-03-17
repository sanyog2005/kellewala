import React, { useState } from 'react';
import { 
  Wallet, 
  Package, 
  AlertOctagon, 
  TrendingUp, 
  Thermometer, 
  Clock,
  ChevronRight,
  MoreVertical,
  Search,
  Filter,
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Plus,
  Edit2,
  X,
  Save,
  Trash2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// --- Constants & Mock Data ---

const SALES_DATA = [
  { name: 'Mon', sales: 4000, orders: 24 },
  { name: 'Tue', sales: 3000, orders: 18 },
  { name: 'Wed', sales: 2000, orders: 12 },
  { name: 'Thu', sales: 2780, orders: 19 },
  { name: 'Fri', sales: 1890, orders: 15 },
  { name: 'Sat', sales: 2390, orders: 22 },
  { name: 'Sun', sales: 3490, orders: 28 },
];

const STOCK_DATA = [
  { name: 'G9 Cavendish', value: 400, color: '#10B981' }, 
  { name: 'Yelakki', value: 300, color: '#F59E0B' }, 
  { name: 'Robusta', value: 150, color: '#3B82F6' }, 
  { name: 'Red Banana', value: 100, color: '#EF4444' }, 
];

const STATS_DATA = [
  { title: "Total Revenue", value: "₹ 4.5 L", subtext: "vs ₹ 3.2 L last month", icon: Wallet, color: "bg-rose-500", text: "text-rose-600", trend: 12.5 },
  { title: "Active Stock", value: "1,200", subtext: "Crates in 4 Rooms", icon: Package, color: "bg-amber-500", text: "text-amber-600", trend: 5.2 },
  { title: "Dispatched", value: "350", subtext: "Crates today", icon: TrendingUp, color: "bg-emerald-500", text: "text-emerald-600", trend: 8.1 },
  { title: "Wastage", value: "42", subtext: "Low efficiency", icon: AlertOctagon, color: "bg-orange-500", text: "text-orange-600", trend: -2.4 },
];

const INVOICES = [
  { id: 'INV-001', client: 'Raju Fresh Mart', items: '20 Crates (G9)', amount: '₹12,400', status: 'Paid', date: 'Today, 10:30 AM' },
  { id: 'INV-002', client: 'Metro City Fruits', items: '50 Crates (Yelakki)', amount: '₹45,200', status: 'Pending', date: 'Yesterday, 4:15 PM' },
  { id: 'INV-003', client: 'Golden Banana Co.', items: '15 Crates (G9)', amount: '₹9,800', status: 'Overdue', date: 'Oct 24, 2024' },
  { id: 'INV-004', client: 'Laxmi General', items: '10 Crates (Robusta)', amount: '₹6,100', status: 'Paid', date: 'Oct 23, 2024' },
  { id: 'INV-005', client: 'Fresh Choice', items: '30 Crates (Red)', amount: '₹18,500', status: 'Processing', date: 'Today, 09:15 AM' },
];

const INITIAL_ROOMS = [
  { id: '1', variety: 'G9 Cavendish', stage: 'Turning', capacity: 400, temp: 18.5 },
  { id: '2', variety: 'Yelakki', stage: 'Raw', capacity: 300, temp: 14.0 },
  { id: '3', variety: 'G9 Cavendish', stage: 'Gassing', capacity: 450, temp: 16.5 },
  { id: '4', variety: 'Robusta', stage: 'Ready', capacity: 150, temp: 19.0 },
];

// --- Sub-Components ---

const StatCard = ({ title, value, subtext, icon: Icon, color, text, trend }) => (
  <motion.div 
    variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
    whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm transition-all relative overflow-hidden"
  >
    <div className={`absolute top-0 right-0 p-4 opacity-10 ${text}`}>
        <Icon size={64} />
    </div>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 ${text}`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={`flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {trend > 0 ? <ArrowUpRight size={12} strokeWidth={3} /> : <ArrowDownRight size={12} strokeWidth={3} />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div className="relative z-10">
      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
      <p className="text-xs text-slate-400 mt-2 font-medium">
        {subtext}
      </p>
    </div>
  </motion.div>
);

const RipeningRoomCard = ({ id, variety, stage, capacity, temp, onEdit }) => {
  const getStageColor = (s) => {
    if (s === 'Raw') return 'bg-emerald-500';
    if (s === 'Gassing') return 'bg-blue-500';
    if (s === 'Turning') return 'bg-yellow-400';
    if (s === 'Ready') return 'bg-orange-400';
    return 'bg-slate-400';
  };

  const percentage = (stage === 'Raw' ? 15 : stage === 'Gassing' ? 40 : stage === 'Turning' ? 70 : 100);

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative"
    >
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => onEdit({ id, variety, stage, capacity, temp })}
          className="p-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors"
        >
          <Edit2 size={14} />
        </button>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 text-xs font-black text-slate-600">#{id}</div>
          <div>
             <h4 className="text-slate-900 font-bold text-sm leading-tight">{variety}</h4>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Capacity: {capacity}</span>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 text-xs font-bold px-2.5 py-1.5 rounded-lg ${temp > 20 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
          <Thermometer size={14} /> {temp}°C
        </div>
      </div>
      
      <div className="flex justify-between items-end mb-2">
        <span className="text-xs font-bold text-slate-500">Stage: <span className="text-slate-900">{stage}</span></span>
        <span className="text-[10px] font-black text-slate-400 uppercase">Day 3/5</span>
      </div>

      <div className="relative h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className={`h-full ${getStageColor(stage)} relative`}
        >
          <div className="absolute inset-0 bg-white/30 animate-[pulse_2s_infinite]" />
        </motion.div>
      </div>
    </motion.div>
  );
};

// --- Modal Component ---

const RoomModal = ({ isOpen, onClose, room, onSave, onDelete }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      id: room ? room.id : Date.now().toString(),
      variety: formData.get('variety'),
      stage: formData.get('stage'),
      capacity: formData.get('capacity'),
      temp: formData.get('temp'),
    };
    onSave(data);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
            {room ? 'Edit Room Details' : 'Add New Room'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Variety</label>
            <select name="variety" defaultValue={room?.variety} className="w-full p-3 border-2 border-slate-200 rounded-xl bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold text-slate-700 transition-all">
              <option>G9 Cavendish</option>
              <option>Yelakki</option>
              <option>Robusta</option>
              <option>Red Banana</option>
              <option>Nendran</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Ripening Stage</label>
            <select name="stage" defaultValue={room?.stage || 'Raw'} className="w-full p-3 border-2 border-slate-200 rounded-xl bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none font-bold text-slate-700 transition-all">
              <option value="Raw">Raw (Storage)</option>
              <option value="Gassing">Gassing (Treatment)</option>
              <option value="Turning">Turning (Color Change)</option>
              <option value="Ready">Ready (Ripe)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Capacity</label>
              <input name="capacity" type="number" defaultValue={room?.capacity} placeholder="0" className="w-full p-3 border-2 border-slate-200 rounded-xl outline-none focus:border-indigo-500 font-bold text-slate-700" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Temp (°C)</label>
              <input name="temp" type="number" step="0.1" defaultValue={room?.temp} placeholder="0.0" className="w-full p-3 border-2 border-slate-200 rounded-xl outline-none focus:border-indigo-500 font-bold text-slate-700" required />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            {room && (
              <button 
                type="button" 
                onClick={() => onDelete(room.id)}
                className="p-3.5 border-2 border-rose-100 text-rose-600 rounded-xl font-bold hover:bg-rose-50 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            )}
            <button type="submit" className="flex-1 py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95 flex justify-center items-center gap-2">
              <Save size={18} /> {room ? 'Save Changes' : 'Create Room'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// --- Main Dashboard Page ---

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Room Management State
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(null);

  // Handlers
  const handleAddRoom = () => {
    setCurrentRoom(null);
    setIsRoomModalOpen(true);
  };

  const handleEditRoom = (room) => {
    setCurrentRoom(room);
    setIsRoomModalOpen(true);
  };

  const handleSaveRoom = (roomData) => {
    if (currentRoom) {
      setRooms(rooms.map(r => r.id === roomData.id ? roomData : r));
    } else {
      setRooms([...rooms, { ...roomData, id: (rooms.length + 1).toString() }]);
    }
    setIsRoomModalOpen(false);
  };

  const handleDeleteRoom = (roomId) => {
    if (window.confirm('Are you sure you want to remove this room?')) {
      setRooms(rooms.filter(r => r.id !== roomId));
      setIsRoomModalOpen(false);
    }
  };

  const filteredInvoices = INVOICES.filter(inv => 
    inv.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    console.log("Generating report...");
  };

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
      className="bg-slate-50 min-h-screen text-slate-900 font-sans p-6 lg:p-8"
    >
      
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Header */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard</h1>
            <p className="text-slate-500 font-medium mt-1">Real-time supply chain overview.</p>
          </div>
          <div className="flex gap-3">
            <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Quick search..." 
                    className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500/20 w-48 shadow-sm"
                />
            </div>
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
            >
              <Download size={18} /> Report
            </button>
          </div>
        </motion.div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Charts & Monitoring Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          {/* Left: Charts (Sales & Distribution) */}
          <motion.div variants={itemVariants} className="xl:col-span-2 space-y-6">
            
            {/* Sales Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="font-bold text-slate-900 text-lg">Sales Trends</h3>
                    <p className="text-xs font-medium text-slate-400">Weekly revenue performance</p>
                </div>
                <select className="text-xs font-bold text-slate-600 border-none bg-slate-100 rounded-lg px-3 py-1.5 outline-none cursor-pointer hover:bg-slate-200 transition-colors">
                  <option>This Week</option>
                  <option>Last Week</option>
                </select>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={SALES_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} tickFormatter={(value) => `₹${value/1000}k`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                      itemStyle={{ color: '#fff', fontWeight: 600 }}
                      cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="sales" 
                        stroke="#10B981" 
                        strokeWidth={4} 
                        dot={{r: 0}} 
                        activeDot={{r: 6, strokeWidth: 0, fill: '#10B981'}} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Live Ripening Status (UPDATED) */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Live Ripening</h3>
                  <p className="text-xs font-medium text-slate-400">Real-time chamber monitoring</p>
                </div>
                <button 
                  onClick={handleAddRoom}
                  className="flex items-center gap-1.5 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100"
                >
                  <Plus size={14} /> Add Room
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatePresence>
                  {rooms.map((room) => (
                    <RipeningRoomCard 
                      key={room.id} 
                      {...room} 
                      onEdit={handleEditRoom}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right: Alerts & Distribution */}
          <motion.div variants={itemVariants} className="space-y-6">
            
            {/* Stock Distribution - Glassmorphism Style */}
            <div className="relative overflow-hidden rounded-3xl border border-white/50 shadow-xl bg-white/30 backdrop-blur-md flex flex-col h-[420px] group">
              {/* Decorative Background Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none group-hover:bg-indigo-500/20 transition-colors duration-700"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -ml-10 -mb-10 pointer-events-none group-hover:bg-emerald-500/20 transition-colors duration-700"></div>

              <div className="relative z-10 p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-black text-slate-800 text-xl tracking-tight">Stock Levels</h3>
                        <p className="text-xs font-bold text-slate-500/80 uppercase tracking-wider">Inventory Breakdown</p>
                    </div>
                    <div className="bg-white/50 p-2 rounded-xl border border-white/50 shadow-sm backdrop-blur-sm">
                        <Package size={20} className="text-slate-700" />
                    </div>
                </div>
                
                <div className="flex-1 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={STOCK_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={6}
                        dataKey="value"
                        cornerRadius={8}
                        stroke="none"
                      >
                        {STOCK_DATA.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.color} 
                            style={{ filter: `drop-shadow(0px 10px 10px ${entry.color}40)` }}
                          />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                            backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                            backdropFilter: 'blur(8px)',
                            borderRadius: '16px', 
                            border: '1px solid rgba(255,255,255,0.5)', 
                            boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
                            color: '#1e293b',
                            fontWeight: 'bold'
                        }}
                        itemStyle={{ color: '#334155' }}
                        formatter={(value) => [`${value} Crates`, 'Quantity']} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Centered Total with Glass Effect */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <div className="bg-white/40 backdrop-blur-sm p-4 rounded-full border border-white/50 shadow-inner flex flex-col items-center justify-center w-32 h-32">
                        <span className="text-3xl font-black text-slate-800 drop-shadow-sm">950</span>
                        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Total</span>
                    </div>
                  </div>
                </div>
                
                {/* Legend - Floating Cards */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {STOCK_DATA.map((item, idx) => (
                    <motion.div 
                        key={idx} 
                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.8)' }}
                        className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-white/40 border border-white/60 shadow-sm backdrop-blur-sm transition-all cursor-default"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.2)]" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                        <span className="text-slate-700 font-bold truncate max-w-[80px]">{item.name}</span>
                      </div>
                      <span className="font-black text-slate-800">{item.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex-1">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-900 text-lg">Recent Invoices</h3>
                <button className="p-1.5 hover:bg-white rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                    <MoreVertical size={18} />
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {filteredInvoices.slice(0, 4).map((inv) => (
                    <div key={inv.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-black text-xs group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                {inv.client.charAt(0)}
                            </div>
                            <div>
                                <h5 className="text-sm font-bold text-slate-800">{inv.client}</h5>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{inv.id}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-black text-slate-900">{inv.amount}</p>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                inv.status === 'Paid' ? 'text-emerald-600 bg-emerald-50' : 
                                inv.status === 'Pending' ? 'text-amber-600 bg-amber-50' : 
                                inv.status === 'Overdue' ? 'text-rose-600 bg-rose-50' : 'text-blue-600 bg-blue-50'
                            }`}>
                                {inv.status}
                            </span>
                        </div>
                    </div>
                ))}
              </div>
              <button className="w-full py-3 text-xs font-bold text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors flex items-center justify-center gap-1 border-t border-slate-100">
                  View All Transactions <ChevronRight size={14} />
              </button>
            </div>

          </motion.div>
        </div>

        {/* Room Management Modal */}
        <AnimatePresence>
          {isRoomModalOpen && (
            <RoomModal 
              isOpen={isRoomModalOpen}
              onClose={() => setIsRoomModalOpen(false)}
              room={currentRoom}
              onSave={handleSaveRoom}
              onDelete={handleDeleteRoom}
            />
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default Dashboard;