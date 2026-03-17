import React, { useState } from 'react';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  AlertOctagon, 
  Download, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  CheckCircle,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ReportsPage = () => {
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' or 'finance'
  const [dateRange, setDateRange] = useState('This Month');

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 50 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-black">Reports & Insights</h2>
          <p className="text-slate-600 font-medium mt-1">Analytics for stock health, ripening stages, and financial performance.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Date Filter */}
          <div className="relative group">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="appearance-none bg-white border-2 border-slate-200 text-slate-700 py-3 pl-5 pr-12 rounded-xl focus:outline-none focus:border-green-500 font-bold transition-colors cursor-pointer hover:border-slate-300"
            >
              <option>This Week</option>
              <option>This Month</option>
              <option>Last Quarter</option>
              <option>Year to Date</option>
            </select>
            <Calendar className="absolute right-4 top-3.5 text-slate-400 pointer-events-none group-hover:text-green-600 transition-colors" size={18} />
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors font-bold shadow-lg shadow-slate-200"
          >
            <Download size={20} />
            <span className="hidden md:inline">Export PDF</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Tabs Navigation */}
      <motion.div variants={itemVariants} className="bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200 inline-flex relative">
        {['inventory', 'finance'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-8 py-3 rounded-xl text-sm font-bold transition-all z-10 ${
              activeTab === tab ? 'text-green-800' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-200"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">
              {tab === 'inventory' ? 'Inventory & Ripening' : 'Sales & Financials'}
            </span>
          </button>
        ))}
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'inventory' ? <InventoryReports /> : <FinancialReports />}
        </motion.div>
      </AnimatePresence>

    </motion.div>
  );
};

// ==========================================
// TAB 1: Inventory & Quality Reports
// ==========================================
const InventoryReports = () => {
  return (
    <div className="space-y-6">
      
      {/* Top Cards: Wastage & Stock Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Stock Value" 
          value="₹4,25,000" 
          trend="+12%" 
          trendUp={true} 
          icon={<BarChart3 className="text-green-600" />} 
          color="bg-green-50"
        />
        <StatsCard 
          title="Avg. Batch Age" 
          value="4.2 Days" 
          trend="-0.5 Days" 
          trendUp={true} 
          subtext="Optimal: < 6 Days"
          icon={<Calendar className="text-orange-600" />} 
          color="bg-orange-50"
        />
        <StatsCard 
          title="Wastage Loss" 
          value="₹12,400" 
          trend="+2.4%" 
          trendUp={false} 
          icon={<AlertOctagon className="text-red-600" />} 
          color="bg-red-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Ripening Stage Visualization */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-100"
        >
          <h3 className="text-lg font-extrabold text-black mb-6 flex justify-between items-center">
            Ripening Distribution
            <span className="text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full uppercase tracking-wide">Live Stock</span>
          </h3>
          
          <div className="space-y-7">
            <RipeningBar label="Stage 1: Raw Green" count={450} total={1200} color="bg-green-600" delay={0.3} />
            <RipeningBar label="Stage 3: Turning Yellow" count={320} total={1200} color="bg-yellow-400" delay={0.4} />
            <RipeningBar label="Stage 5: Full Yellow" count={280} total={1200} color="bg-yellow-500" delay={0.5} />
            <RipeningBar label="Stage 7: Spotted (Urgent)" count={150} total={1200} color="bg-orange-600" delay={0.6} />
          </div>
        </motion.div>

        {/* Wastage / Expiry Analytics */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
           className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-lg font-extrabold text-black mb-4">Wastage Causes</h3>
            <div className="flex items-center justify-center h-56 mb-2">
               {/* Animated SVG Donut Chart */}
               <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg width="100%" height="100%" viewBox="0 0 100 100" className="rotate-[-90deg]">
                     {/* Background Circle */}
                     <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                     {/* Data Circle (Red) - 65% */}
                     <motion.circle 
                        cx="50" cy="50" r="40" fill="transparent" stroke="#ef4444" strokeWidth="12" strokeLinecap="round"
                        initial={{ strokeDasharray: "0 251" }} 
                        animate={{ strokeDasharray: "163 251" }} // 65% of 2πr (r=40) ≈ 163
                        transition={{ duration: 1.5, ease: "easeOut" }}
                     />
                     {/* Data Circle (Orange) - 35% starting where red ends */}
                     <motion.circle 
                        cx="50" cy="50" r="40" fill="transparent" stroke="#fb923c" strokeWidth="12" strokeLinecap="round" strokeDashoffset="-163"
                        initial={{ strokeDasharray: "0 251" }} 
                        animate={{ strokeDasharray: "88 251" }} // 35% of 2πr ≈ 88
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                     />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-black text-slate-800">85</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Crates Lost</span>
                  </div>
               </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1"><span className="text-slate-600 font-medium">Over-Ripened (Storage)</span> <span className="font-bold text-black">65%</span></div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: "65%" }} transition={{ duration: 1 }} className="bg-red-500 h-full"></motion.div></div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1"><span className="text-slate-600 font-medium">Transit Damage</span> <span className="font-bold text-black">35%</span></div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: "35%" }} transition={{ duration: 1, delay: 0.2 }} className="bg-orange-400 h-full"></motion.div></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Batch Aging Report Table */}
      <motion.div 
         initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
         className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-lg font-extrabold text-black">Batch Aging Report</h3>
          <button className="text-sm text-green-700 font-bold hover:underline flex items-center gap-1">
             View All Batches <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white text-xs uppercase text-slate-400 font-bold tracking-wider">
              <tr>
                <th className="p-5">Batch ID</th>
                <th className="p-5">Item Type</th>
                <th className="p-5">In-Date</th>
                <th className="p-5">Age (Days)</th>
                <th className="p-5">Current Stage</th>
                <th className="p-5 text-right">Stock Qty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm font-medium">
              <tr className="bg-red-50/50 hover:bg-red-50 transition-colors">
                <td className="p-5 font-bold text-black">BAT-2023-88</td>
                <td className="p-5 text-slate-600">Robusta (A)</td>
                <td className="p-5 text-slate-600">Oct 20</td>
                <td className="p-5"><span className="text-red-600 font-black bg-red-100 px-2 py-1 rounded">12 Days</span></td>
                <td className="p-5 text-slate-800">Spotted</td>
                <td className="p-5 text-right font-bold text-black">24 Crates</td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-5 font-bold text-black">BAT-2023-92</td>
                <td className="p-5 text-slate-600">Cavendish (G9)</td>
                <td className="p-5 text-slate-600">Oct 28</td>
                <td className="p-5 text-slate-800"><span className="bg-slate-100 px-2 py-1 rounded">4 Days</span></td>
                <td className="p-5 text-slate-800">Turning</td>
                <td className="p-5 text-right font-bold text-black">150 Crates</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

// ==========================================
// TAB 2: Financial & Sales Reports
// ==========================================
const FinancialReports = () => {
  return (
    <div className="space-y-6">
       
       {/* Sales Summary Cards */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Revenue" 
          value="₹12,45,000" 
          trend="+8%" 
          trendUp={true} 
          icon={<TrendingUp className="text-blue-600" />} 
          color="bg-blue-50"
        />
        <StatsCard 
          title="Outstanding Due" 
          value="₹3,20,000" 
          trend="+5%" 
          trendUp={false} // Bad trend because debt increased
          icon={<AlertOctagon className="text-red-600" />} 
          subtext="Across 4 Distributors"
          color="bg-red-50"
        />
        <StatsCard 
          title="Crates Sold" 
          value="2,450" 
          trend="+150" 
          trendUp={true} 
          icon={<PieChart className="text-purple-600" />} 
          color="bg-purple-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Outstanding Report (Distributor-wise) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="text-lg font-extrabold text-black">Outstanding Payments</h3>
            <button className="text-sm bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg font-bold hover:bg-blue-200 transition-colors">Send Reminders</button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-white text-xs uppercase text-slate-400 font-bold tracking-wider">
              <tr>
                <th className="p-5">Distributor</th>
                <th className="p-5">Last Payment</th>
                <th className="p-5">Pending Since</th>
                <th className="p-5 text-right">Amount Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm font-medium">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-5 font-bold text-black">Ramesh Fruits - Delhi</td>
                <td className="p-5 text-slate-500">2 Days ago</td>
                <td className="p-5 text-slate-400">-</td>
                <td className="p-5 text-right font-bold text-slate-700">₹45,000</td>
              </tr>
              <tr className="bg-red-50/30 hover:bg-red-50 transition-colors">
                <td className="p-5 font-bold text-black">Kisan Mandi - Agra</td>
                <td className="p-5 text-slate-500">20 Days ago</td>
                <td className="p-5 text-red-600 font-bold">15 Days Overdue</td>
                <td className="p-5 text-right font-black text-red-600">₹1,25,000</td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="p-5 font-bold text-black">Fresh Bazaar</td>
                <td className="p-5 text-slate-500">Yesterday</td>
                <td className="p-5 text-slate-400">-</td>
                <td className="p-5 text-right font-bold text-slate-700">₹12,000</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        {/* Payment Mode Report */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
           className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-100"
        >
          <h3 className="text-lg font-extrabold text-black mb-6">Payment Methods</h3>
          <div className="space-y-6">
            <PaymentBar mode="Bank Transfer" amount="₹8.5L" percent="65%" color="bg-blue-600" delay={0.4} />
            <PaymentBar mode="Cash" amount="₹2.4L" percent="20%" color="bg-green-600" delay={0.5} />
            <PaymentBar mode="UPI / Online" amount="₹1.5L" percent="15%" color="bg-purple-600" delay={0.6} />
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-3">
             <div className="bg-slate-100 p-2 rounded-lg">
                <FileText size={16} className="text-slate-500" />
             </div>
             <p className="text-xs text-slate-500 leading-relaxed font-medium">Cash collections require manual verification by 6 PM daily to ensure ledger accuracy.</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};


// --- Helper Components for Visuals ---

const StatsCard = ({ title, value, trend, trendUp, icon, subtext, color }) => (
  <motion.div 
    whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
    className="bg-white p-6 rounded-3xl border border-slate-200 shadow-lg shadow-slate-100 flex items-start justify-between cursor-default transition-all duration-300"
  >
    <div>
      <p className="text-sm font-bold text-slate-500 mb-1 tracking-wide">{title}</p>
      <h3 className="text-3xl font-black text-black tracking-tight">{value}</h3>
      <div className="flex items-center gap-2 mt-3">
        <span className={`flex items-center text-xs font-black px-2.5 py-1 rounded-full ${trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {trendUp ? <ArrowUpRight size={14} strokeWidth={3} /> : <ArrowDownRight size={14} strokeWidth={3} />}
          {trend}
        </span>
        {subtext && <span className="text-xs font-medium text-slate-400">{subtext}</span>}
      </div>
    </div>
    <div className={`p-4 rounded-2xl ${color}`}>{icon}</div>
  </motion.div>
);

const RipeningBar = ({ label, count, total, color, delay = 0 }) => {
  const percentage = Math.round((count / total) * 100);
  return (
    <div>
      <div className="flex justify-between text-sm mb-2 font-bold">
        <span className="text-slate-700">{label}</span>
        <span className="text-slate-500">{count} Crates ({percentage}%)</span>
      </div>
      <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border border-slate-100">
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: `${percentage}%` }} 
          transition={{ duration: 1, delay: delay, ease: "circOut" }}
          className={`h-full ${color} rounded-full`} 
        />
      </div>
    </div>
  );
};

const PaymentBar = ({ mode, amount, percent, color, delay = 0 }) => (
  <div>
    <div className="flex justify-between text-sm mb-2 font-bold">
      <span className="text-slate-700">{mode}</span>
      <span className="text-black">{amount}</span>
    </div>
    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }} 
        animate={{ width: percent }} 
        transition={{ duration: 1, delay: delay, ease: "circOut" }}
        className={`h-full ${color} rounded-full`} 
      />
    </div>
  </div>
);

export default ReportsPage;