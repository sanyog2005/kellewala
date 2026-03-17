import React, { useState } from 'react';
import { 
  IndianRupee, Banknote, Landmark, FileText, 
  CheckCircle, AlertCircle, Printer, Share2, X, History 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PaymentsPage = () => {
  const [selectedDistributor, setSelectedDistributor] = useState(1);
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('upi');
  const [referenceId, setReferenceId] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);

  const distributors = [
    { id: 1, name: 'Ramesh Fruits - Delhi', outstanding: 45000 },
    { id: 2, name: 'Kisan Mandi - Agra', outstanding: 125000 },
  ];

  const [invoices] = useState([
    { id: 'INV-001', date: '2023-10-01', amount: 15000, status: 'Overdue' },
    { id: 'INV-002', date: '2023-10-05', amount: 20000, status: 'Pending' },
    { id: 'INV-003', date: '2023-10-10', amount: 10000, status: 'Pending' },
    { id: 'INV-004', date: '2023-10-15', amount: 25000, status: 'Pending' },
  ]);

  const calculateAllocation = (payAmount) => {
    let remaining = parseFloat(payAmount) || 0;
    return invoices.map(inv => {
      let allocated = 0;
      let status = 'unpaid';
      if (remaining > 0) {
        if (remaining >= inv.amount) {
          allocated = inv.amount;
          remaining -= inv.amount;
          status = 'full';
        } else {
          allocated = remaining;
          remaining = 0;
          status = 'partial';
        }
      }
      return { ...inv, allocated, paymentStatus: status };
    });
  };

  const allocatedInvoices = calculateAllocation(amount);

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const transaction = {
      id: `TXN-${Math.floor(Math.random() * 10000)}`,
      distributor: distributors.find(d => d.id === parseInt(selectedDistributor)).name,
      amount: amount,
      mode: paymentMode,
      date: new Date().toLocaleString(),
      reference: referenceId || 'N/A'
    };
    setLastTransaction(transaction);
    setShowReceipt(true);
    setAmount('');
    setReferenceId('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row h-[calc(100vh-2rem)] gap-6"
    >
      
      {/* LEFT: Payment Entry Form */}
      <motion.div variants={itemVariants} className="w-full lg:w-1/3 space-y-6 z-10 p-5">
        <div>
          <h2 className="text-2xl font-bold text-black p-5">Receive Payment</h2>
          <p className="text-black font-medium opacity-80">Record incoming payments and settle invoices.</p>
        </div>

        <div className="bg-gradient-to-br from-white to-slate-50 p-10 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/60 relative overflow-hidden">
          
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-green-100/50 rounded-full blur-3xl pointer-events-none"></div>

          <form onSubmit={handlePaymentSubmit} className="space-y-6 relative">
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-black">Received From</label>
              <select 
                value={selectedDistributor}
                onChange={(e) => setSelectedDistributor(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-4 focus:ring-green-500/20 focus:border-green-500 outline-none bg-white/50 backdrop-blur-sm transition-all duration-300 text-black font-semibold"
              >
                {distributors.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <ModeCard label="Cash" icon={<Banknote size={20}/>} active={paymentMode === 'cash'} onClick={() => setPaymentMode('cash')} />
              <ModeCard label="UPI" icon={<IndianRupee size={20}/>} active={paymentMode === 'upi'} onClick={() => setPaymentMode('upi')} />
              <ModeCard label="Bank" icon={<Landmark size={20}/>} active={paymentMode === 'bank'} onClick={() => setPaymentMode('bank')} />
              <ModeCard label="Cheque" icon={<FileText size={20}/>} active={paymentMode === 'cheque'} onClick={() => setPaymentMode('cheque')} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-black">Amount Received (₹)</label>
              <div className="relative group">
                <span className="absolute left-3 top-3 text-gray-900 font-extrabold group-focus-within:text-green-700 transition-colors">₹</span>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 text-lg font-extrabold text-black border border-slate-300 rounded-xl focus:ring-4 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all duration-300 placeholder:text-gray-400"
                  placeholder="0.00"
                  required
                />
              </div>
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-xs text-black font-medium flex items-center gap-1"
              >
                <CheckCircle size={12} className="text-green-700"/> Auto-allocating via FIFO
              </motion.p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-black">
                {paymentMode === 'cheque' ? 'Cheque Number' : 'Transaction Ref ID'}
              </label>
              <input 
                type="text" 
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-300 text-black font-medium"
                placeholder={paymentMode === 'cheque' ? '######' : 'UPI/UTR Reference...'}
              />
            </div>

            <motion.button 
              type="submit" 
              whileHover={{ scale: 1.02, boxShadow: "0 10px 15px -3px rgba(21, 128, 61, 0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-700/30 transition-all flex justify-center items-center gap-2 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 blur-md hover:translate-x-full transition-transform duration-700 ease-in-out transform -translate-x-full"></div>
              <CheckCircle size={20} />
              Confirm Payment
            </motion.button>

          </form>
        </div>
      </motion.div>

      {/* RIGHT: Settlement View & Invoice List */}
      <motion.div variants={itemVariants} className="flex-1 flex flex-col h-full space-y-6">
        
        {/* Outstanding Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-black text-white m-6 rounded-2xl shadow-xl shadow-slate-900/20 flex justify-between items-center relative overflow-hidden p-5">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="relative">
            <p className="text-gray-300 text-sm font-medium mb-1">Total Outstanding Balance</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-white">₹45,000</h2>
          </div>
          <div className="text-right relative">
             <motion.div 
               animate={{ scale: [1, 1.05, 1] }}
               transition={{ repeat: Infinity, duration: 2 }}
               className="flex items-center gap-2 text-red-100 text-sm font-bold bg-red-600/30 px-4 py-1.5 rounded-full border border-red-500/30 backdrop-blur-md"
            >
                <AlertCircle size={16} /> 2 Overdue
             </motion.div>
             <p className="text-xs text-gray-400 mt-2">Last payment: 3 days ago</p>
          </div>
        </div>

        {/* Invoice List */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/60 flex-1 flex flex-col overflow-hidden relative z-0">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/80 backdrop-blur-sm">
            <h3 className="font-bold text-black flex items-center gap-2">
              <History size={18} className="text-black" /> Pending Invoices
            </h3>
            <span className="text-xs font-bold text-black bg-gray-200 px-2 py-1 rounded-md">FIFO Method</span>
          </div>

          <div className="overflow-y-auto p-0 relative z-10">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-100 sticky top-0 z-20 text-xs font-extrabold text-black uppercase tracking-wider shadow-sm">
                <tr>
                  <th className="p-4">Invoice #</th>
                  <th className="p-4">Due Date</th>
                  <th className="p-4 text-right">Amount</th>
                  <th className="p-4 text-right">Allocation</th>
                  <th className="p-4 text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allocatedInvoices.map((inv) => (
                  <InvoiceRow key={inv.id} inv={inv} />
                ))}
              </tbody>
            </table>
            
            {invoices.length === 0 && (
              <div className="p-12 text-center text-black flex flex-col items-center">
                <CheckCircle size={48} className="text-green-600 mb-4" />
                <p className="font-bold">All caught up! No pending invoices.</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Animated Receipt Modal */}
      <AnimatePresence>
        {showReceipt && lastTransaction && (
          <ReceiptModal 
            lastTransaction={lastTransaction} 
            onClose={() => setShowReceipt(false)} 
          />
        )}
      </AnimatePresence>

    </motion.div>
  );
};

// --- Sub-components ---

const InvoiceRow = ({ inv }) => {
    const isFullyPaid = inv.paymentStatus === 'full';
    const isPartiallyPaid = inv.paymentStatus === 'partial';
  
    const targetBg = isFullyPaid ? '#ecfdf5' : isPartiallyPaid ? '#fefce8' : '#ffffff'; 
    const targetTextColor = isFullyPaid ? '#15803d' : isPartiallyPaid ? '#a16207' : '#000000'; // Pure black for default
    const targetBorderColor = isFullyPaid ? '#dcfce7' : isPartiallyPaid ? '#fef9c3' : 'transparent';

    return (
      <motion.tr 
        animate={{ 
            backgroundColor: targetBg,
            borderColor: targetBorderColor
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="border-l-4 border-transparent"
      >
        <td className="p-4 font-bold text-black">
          {inv.id}
          {inv.status === 'Overdue' && !isFullyPaid && (
            <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-600 text-[10px] uppercase font-bold rounded-full tracking-wider">Overdue</span>
          )}
        </td>
        <td className="p-4 text-black font-medium text-sm">{inv.date}</td>
        <td className="p-4 text-right font-bold text-black">₹{inv.amount.toLocaleString()}</td>
        <motion.td 
            animate={{ color: targetTextColor }}
            className="p-4 text-right font-bold"
        >
           <AnimatePresence mode='wait'>
            <motion.span
                key={inv.allocated}
                initial={{ opacity: 0.5, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="block"
            >
              {inv.allocated > 0 ? `- ₹${inv.allocated.toLocaleString()}` : '-'}
            </motion.span>
            </AnimatePresence>
        </motion.td>
        <td className="p-4 text-right font-mono font-bold text-black">
          ₹{(inv.amount - inv.allocated).toLocaleString()}
        </td>
      </motion.tr>
    );
};

const ModeCard = ({ label, icon, active, onClick }) => (
  <motion.button 
    type="button"
    onClick={onClick}
    whileHover={{ scale: 1.03, y: -2 }}
    whileTap={{ scale: 0.97 }}
    animate={{ 
        backgroundColor: active ? '#ecfdf5' : '#ffffff',
        borderColor: active ? '#16a34a' : '#e2e8f0',
        boxShadow: active ? "0 4px 6px -1px rgba(22, 163, 74, 0.2)" : "none"
    }}
    className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-colors ${
      active ? 'text-green-800' : 'text-black hover:border-green-300 hover:bg-slate-50'
    }`}
  >
    <motion.div 
        animate={{ scale: active ? 1.1 : 1 }}
        className={`mb-2 p-2 rounded-full ${active ? 'bg-green-200 text-green-800' : 'bg-gray-100 text-black'}`}>
        {icon}
    </motion.div>
    <span className="text-xs font-bold">{label}</span>
  </motion.button>
);

const ReceiptModal = ({ lastTransaction, onClose }) => (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative"
      >
        <div className="bg-gradient-to-b from-green-700 to-green-800 p-8 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
             <motion.div animate={{ scale: [1, 2], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }} className="w-32 h-32 border-4 border-white rounded-full absolute" />
             <motion.div animate={{ scale: [1, 2], opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4, ease: "easeOut" }} className="w-32 h-32 border-4 border-white rounded-full absolute" />
          </div>

          <button onClick={onClose} className="absolute top-4 right-4 bg-white/10 hover:bg-white/30 p-2 rounded-full transition-colors">
            <X size={18} />
          </button>
          
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
            <motion.svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <motion.path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                <motion.path d="m9 11 3 3L22 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
            </motion.svg>
          </div>
          <h3 className="text-2xl font-extrabold relative z-10">Payment Successful!</h3>
          <p className="text-green-100 text-sm font-medium mt-1 relative z-10">Receipt #{lastTransaction.id}</p>
        </div>

        <div className="p-8 space-y-5">
          <div className="flex justify-between items-center border-b border-dashed border-slate-300 pb-5">
            <span className="text-gray-900 font-bold">Amount Paid</span>
            <span className="text-3xl font-extrabold text-black">₹{parseFloat(lastTransaction.amount).toLocaleString()}</span>
          </div>
          
          <div className="space-y-3 text-sm">
            <ReceiptRow label="Received From" value={lastTransaction.distributor} />
            <ReceiptRow label="Date & Time" value={lastTransaction.date} />
            <ReceiptRow label="Payment Mode" value={lastTransaction.mode.toUpperCase()} />
            <ReceiptRow label="Reference ID" value={lastTransaction.reference} />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center justify-center gap-2 border-2 border-slate-300 text-black py-3 rounded-xl hover:bg-slate-50 hover:border-slate-400 font-bold transition-colors">
              <Printer size={18} /> Print
            </motion.button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center justify-center gap-2 bg-green-700 text-white py-3 rounded-xl hover:bg-green-800 shadow-lg shadow-green-700/20 font-bold transition-colors">
              <Share2 size={18} /> Share
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
);

const ReceiptRow = ({ label, value }) => (
  <div className="flex justify-between items-start">
    <span className="text-gray-900 font-bold">{label}</span>
    <span className="text-black font-extrabold text-right">{value}</span>
  </div>
);

export default PaymentsPage;