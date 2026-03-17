import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Landmark, 
  Smartphone, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Receipt,
  ArrowRight,
  Loader2,
  Wallet,
  Building2,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Mock Data ---
const UNPAID_INVOICES = [
  { id: 'INV-2024-001', orderId: 'ORD-8821', date: 'Oct 26, 2024', due: 'Nov 26, 2024', amount: 8500, items: '20x G9 Cavendish', status: 'Due Soon' },
  { id: 'INV-2024-004', orderId: 'ORD-8790', date: 'Oct 18, 2024', due: 'Oct 28, 2024', amount: 15300, items: '100x Poovan', status: 'Due Soon' },
  { id: 'INV-2024-005', orderId: 'ORD-8785', date: 'Oct 05, 2024', due: 'Oct 15, 2024', amount: 4200, items: '15x Robusta', status: 'Overdue' },
  { id: 'INV-2024-008', orderId: 'ORD-8772', date: 'Sep 28, 2024', due: 'Oct 28, 2024', amount: 12100, items: '50x Nendran', status: 'Overdue' },
];

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / QR', icon: Smartphone, description: 'Google Pay, PhonePe, Paytm' },
  { id: 'card', label: 'Credit / Debit', icon: CreditCard, description: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: Landmark, description: 'All Major Banks Supported' },
];

const DistributorBillPay = () => {
  const [selectedInvoices, setSelectedInvoices] = useState(['INV-2024-005']); // Pre-select overdue
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Calculate Totals
  const totalDue = UNPAID_INVOICES.reduce((sum, inv) => sum + inv.amount, 0);
  const totalSelected = UNPAID_INVOICES
    .filter(inv => selectedInvoices.includes(inv.id))
    .reduce((sum, inv) => sum + inv.amount, 0);

  const handleToggleInvoice = (id) => {
    if (selectedInvoices.includes(id)) {
      setSelectedInvoices(selectedInvoices.filter(i => i !== id));
    } else {
      setSelectedInvoices([...selectedInvoices, id]);
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <SuccessView 
        amount={totalSelected} 
        count={selectedInvoices.length} 
        onReset={() => {
          setIsSuccess(false);
          setSelectedInvoices([]);
        }} 
      />
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50 font-sans p-6 lg:p-8"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Bill Payments</h1>
            <p className="text-slate-500 font-medium mt-1 flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-600" /> Secure Payment Gateway
            </p>
          </div>
          <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Outstanding</p>
              <p className="text-xl font-black text-slate-900">₹ {totalDue.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Invoice Selection */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-lg font-black text-slate-900">Select Invoices</h2>
                <span className="text-sm font-bold text-slate-500">{selectedInvoices.length} Selected</span>
              </div>
              
              <div className="divide-y divide-slate-100">
                {UNPAID_INVOICES.map((inv) => (
                  <label 
                    key={inv.id} 
                    className={`flex items-start gap-4 p-5 cursor-pointer transition-all hover:bg-slate-50 ${selectedInvoices.includes(inv.id) ? 'bg-emerald-50/30' : ''}`}
                  >
                    <div className="pt-1">
                      <input 
                        type="checkbox" 
                        checked={selectedInvoices.includes(inv.id)}
                        onChange={() => handleToggleInvoice(inv.id)}
                        className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-slate-900">{inv.id}</span>
                        <span className="font-black text-slate-900">₹ {inv.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">{inv.items}</span>
                        {inv.status === 'Overdue' ? (
                           <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                             <AlertCircle size={10} /> Overdue
                           </span>
                        ) : (
                           <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                             Due {inv.due}
                           </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 font-medium mt-1">Ref: {inv.orderId} • Issued {inv.date}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Payment Details */}
          <div className="space-y-6">
            
            {/* Payment Summary Card */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/50 p-6 sticky top-6">
              <h2 className="text-lg font-black text-slate-900 mb-6">Payment Details</h2>

              {/* Payment Methods */}
              <div className="space-y-3 mb-8">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Choose Method</p>
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                      paymentMethod === method.id 
                        ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500/20' 
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${paymentMethod === method.id ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      <method.icon size={20} />
                    </div>
                    <div>
                      <span className={`block text-sm font-bold ${paymentMethod === method.id ? 'text-emerald-900' : 'text-slate-700'}`}>
                        {method.label}
                      </span>
                      <span className="block text-[10px] font-medium text-slate-400">
                        {method.description}
                      </span>
                    </div>
                    {paymentMethod === method.id && (
                      <CheckCircle2 size={18} className="ml-auto text-emerald-600" />
                    )}
                  </button>
                ))}
              </div>

              {/* Dynamic Input Fields Mock */}
              <div className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
                {paymentMethod === 'upi' && (
                  <div className="text-center py-2">
                    <div className="w-32 h-32 bg-white mx-auto mb-3 rounded-lg border border-slate-200 flex items-center justify-center">
                       {/* Placeholder QR */}
                       <div className="grid grid-cols-3 gap-1 opacity-20">
                          {[...Array(9)].map((_, i) => <div key={i} className="w-6 h-6 bg-slate-900 rounded-sm"></div>)}
                       </div>
                    </div>
                    <p className="text-xs font-bold text-slate-500">Scan QR to Pay</p>
                    <div className="relative mt-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="bg-slate-50 px-2 text-slate-400 font-bold uppercase">Or enter ID</span>
                        </div>
                    </div>
                    <input type="text" placeholder="username@upi" className="mt-3 w-full p-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500 transition-colors" />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-3">
                    <input type="text" placeholder="Card Number" className="w-full p-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM / YY" className="w-full p-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500" />
                      <input type="text" placeholder="CVV" className="w-full p-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500" />
                    </div>
                    <input type="text" placeholder="Cardholder Name" className="w-full p-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500" />
                  </div>
                )}
                
                {paymentMethod === 'netbanking' && (
                  <select className="w-full p-2.5 text-sm bg-white border border-slate-200 rounded-lg outline-none focus:border-emerald-500 font-medium text-slate-600">
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India</option>
                    <option>Axis Bank</option>
                  </select>
                )}
              </div>

              {/* Total & Pay Button */}
              <div className="border-t border-slate-100 pt-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-500">Subtotal</span>
                  <span className="text-sm font-bold text-slate-900">₹ {totalSelected.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium text-slate-500">Processing Fee</span>
                  <span className="text-sm font-bold text-slate-900">₹ 0</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="font-bold text-slate-900">Total Payable</span>
                  <span className="font-black text-emerald-600">₹ {totalSelected.toLocaleString()}</span>
                </div>
              </div>

              <button 
                onClick={handlePayment}
                disabled={selectedInvoices.length === 0 || isProcessing}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    Pay ₹ {totalSelected.toLocaleString()} <ArrowRight size={20} />
                  </>
                )}
              </button>
              
              <p className="text-[10px] text-center text-slate-400 font-medium mt-4 flex items-center justify-center gap-1">
                <ShieldCheck size={12} /> SSL Encrypted Transaction
              </p>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

// Success View Component
const SuccessView = ({ amount, count, onReset }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="min-h-screen bg-slate-50 flex items-center justify-center p-6"
  >
    <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl max-w-md w-full text-center">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 size={40} strokeWidth={3} />
      </div>
      <h2 className="text-2xl font-black text-slate-900 mb-2">Payment Successful!</h2>
      <p className="text-slate-500 font-medium mb-8">
        We have received your payment of <strong className="text-emerald-600">₹ {amount.toLocaleString()}</strong> for {count} invoices.
      </p>
      
      <div className="bg-slate-50 rounded-xl p-4 mb-8 border border-slate-100">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-slate-500 font-medium">Transaction ID</span>
          <span className="text-slate-900 font-bold">TXN-88291039</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-500 font-medium">Date</span>
          <span className="text-slate-900 font-bold">Oct 27, 2024, 10:45 AM</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={onReset}
          className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors"
        >
          Close
        </button>
        <button className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
          <Receipt size={18} /> Receipt
        </button>
      </div>
    </div>
  </motion.div>
);

export default DistributorBillPay;