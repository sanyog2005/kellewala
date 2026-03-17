import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Loader2,
  CheckCircle2,
  Briefcase,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const AuthPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [activeRole, setActiveRole] = useState('admin'); // 'admin', 'distributor'
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    companyName: ''
  });

  // Dynamic Theme Colors based on Role
  const theme = {
    admin: {
      primary: 'bg-indigo-600 hover:bg-indigo-700',
      ring: 'focus:ring-indigo-500',
      text: 'text-indigo-600',
      bg: 'bg-indigo-950',
      gradient: 'from-indigo-900 to-slate-900',
      shadow: 'shadow-indigo-200'
    },
    distributor: {
      primary: 'bg-emerald-600 hover:bg-emerald-700',
      ring: 'focus:ring-emerald-500',
      text: 'text-emerald-600',
      bg: 'bg-emerald-950',
      gradient: 'from-emerald-900 to-teal-900',
      shadow: 'shadow-emerald-200'
    }
  };

  const currentTheme = theme[activeRole];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate Login Logic based on Role/Credentials
    setTimeout(() => {
      setIsLoading(false);
      
      console.log(`Logging in as ${activeRole} with ${formData.email}`);
      
      // Store role for app-wide context
      localStorage.setItem('userRole', activeRole);
      localStorage.setItem('userName', formData.name || 'User');

      navigate('/'); 
    }, 1500);
  };

  const roles = [
    { id: 'admin', label: 'Super Admin', icon: ShieldCheck },
    { id: 'distributor', label: 'Distributor', icon: Truck }
  ];

  // Animation Variants
  const formVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.4,
        staggerChildren: 0.1 
      }
    },
    exit: { opacity: 0, x: 20, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans overflow-hidden">
      
      {/* LEFT SIDE: Form Section */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:w-[600px] xl:w-[700px] z-10 bg-white relative transition-colors duration-500">
        <div className="mx-auto w-full max-w-sm lg:w-96 space-y-8">
          
          {/* Brand Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center lg:text-left"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
                <motion.span 
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="text-4xl"
                >
                    🍌
                </motion.span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Kellewala</h2>
            </div>

            {/* Role Selector Tabs */}
            <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-300 ${
                    activeRole === role.id 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <role.icon size={16} className={activeRole === role.id ? currentTheme.text : ''} />
                  {role.label}
                </button>
              ))}
            </div>
            
            <AnimatePresence mode="wait">
                <motion.div
                    key={isLogin ? 'login-header' : 'signup-header'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                >
                    <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                    {isLogin ? `Log in to ${roles.find(r => r.id === activeRole).label} Panel` : `Register as ${roles.find(r => r.id === activeRole).label}`}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500 font-medium">
                    {isLogin 
                        ? 'Please sign in to access your dashboard.' 
                        : 'Start managing your supply chain efficiently.'}
                    </p>
                </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Form Container */}
          <AnimatePresence mode="wait">
            <motion.form 
                key={`${isLogin ? 'login' : 'signup'}-${activeRole}`}
                variants={formVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-5" 
                onSubmit={handleSubmit}
            >
            
            {/* Name Input (Sign Up Only) */}
            {!isLogin && (
                <motion.div variants={itemVariants} className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                    {activeRole === 'distributor' ? 'Business Name' : 'Full Name'}
                </label>
                <div className="relative group">
                    <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:${currentTheme.text.replace('text-', '')} transition-colors`}>
                        {activeRole === 'distributor' ? <Truck size={18} /> : <User size={18} />}
                    </div>
                    <input
                        name="name"
                        type="text"
                        required={!isLogin}
                        value={formData.name}
                        onChange={handleChange}
                        className={`block w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded-xl focus:border-transparent focus:ring-4 focus:ring-opacity-20 outline-none transition-all font-medium text-slate-700 bg-slate-50 focus:bg-white ${currentTheme.ring.replace('focus:ring-', 'focus:ring-').replace('500', '500/20')} focus:border-${activeRole === 'admin' ? 'indigo' : 'emerald'}-500`}
                        placeholder={activeRole === 'distributor' ? 'Fresh Fruits Ltd.' : 'John Doe'}
                    />
                </div>
                </motion.div>
            )}

            {/* Email Input */}
            <motion.div variants={itemVariants} className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email Address</label>
                <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail size={18} />
                </div>
                <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`block w-full pl-10 pr-3 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 ${currentTheme.ring.replace('500', '500/10')} focus:border-${activeRole === 'admin' ? 'indigo' : 'emerald'}-500 transition-all font-medium text-slate-700 bg-slate-50 focus:bg-white`}
                    placeholder={`${activeRole}@kellewala.com`}
                />
                </div>
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants} className="space-y-1.5">
                <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Password</label>
                    {isLogin && (
                        <a href="#" className={`text-xs font-bold ${currentTheme.text} hover:underline`}>
                            Forgot password?
                        </a>
                    )}
                </div>
                <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock size={18} />
                </div>
                <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className={`block w-full pl-10 pr-10 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 ${currentTheme.ring.replace('500', '500/10')} focus:border-${activeRole === 'admin' ? 'indigo' : 'emerald'}-500 transition-all font-medium text-slate-700 bg-slate-50 focus:bg-white`}
                    placeholder="••••••••"
                />
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants} className="pt-2">
                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white ${currentTheme.primary} ${currentTheme.shadow} focus:outline-none focus:ring-2 focus:ring-offset-2 ${currentTheme.ring} transition-all disabled:opacity-70 disabled:cursor-not-allowed active:scale-95`}
                >
                    {isLoading ? (
                    <>
                        <Loader2 className="animate-spin" size={20} />
                        Authenticating...
                    </>
                    ) : (
                    <>
                        {isLogin ? 'Enter Panel' : 'Register Account'}
                        <ArrowRight size={20} />
                    </>
                    )}
                </button>
            </motion.div>
            </motion.form>
          </AnimatePresence>

          {/* Toggle Login/Signup */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="mt-6 text-center"
          >
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-400 font-medium">
                  {isLogin ? 'New to Kellewala?' : 'Already have an account?'}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="w-full flex justify-center py-3 px-4 border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                {isLogin ? `Create ${roles.find(r => r.id === activeRole).label} Account` : 'Sign in to existing account'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT SIDE: Image & Branding (Hidden on Mobile) */}
      <div className={`hidden lg:flex relative flex-1 ${currentTheme.bg} overflow-hidden transition-colors duration-700`}>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
            <div className={`absolute inset-0 bg-gradient-to-br ${currentTheme.gradient} opacity-90 transition-all duration-700`} />
            <motion.div 
                key={activeRole} // Re-animate on role change
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className={`absolute -top-1/2 -right-1/2 w-[1000px] h-[1000px] rounded-full blur-3xl bg-white/10`} 
            />
        </div>

        {/* Branding Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 text-white max-w-2xl mx-auto h-full">
          <motion.div 
            key={`${activeRole}-icon`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-md p-4 rounded-2xl w-fit mb-8 border border-white/20 shadow-xl"
          >
            {activeRole === 'admin' && <Briefcase size={32} className="text-indigo-300" />}
            {activeRole === 'distributor' && <Truck size={32} className="text-emerald-300" />}
          </motion.div>
          
          <motion.h2 
            key={`${activeRole}-title`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-black tracking-tight mb-6 leading-tight"
          >
            {activeRole === 'admin' && <>Manage the entire chain from <span className="text-indigo-300">Harvest to Hub.</span></>}
            {activeRole === 'distributor' && <>Order fresh stock directly from <span className="text-emerald-300">Source to Store.</span></>}
          </motion.h2>
          
          <motion.p 
            key={`${activeRole}-desc`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-slate-300 text-lg mb-10 leading-relaxed font-medium max-w-lg"
          >
            {activeRole === 'admin' && 'Track inventory, manage distributors, and automate your billing. Join hundreds of fruit distributors optimizing their workflow.'}
            {activeRole === 'distributor' && 'Access real-time stock availability, place bulk orders with credit limits, and track your shipments instantly.'}
          </motion.p>

          <motion.div 
            key={`${activeRole}-features`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-5 bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
          >
            {activeRole === 'admin' && (
              <>
                <FeatureRow text="Real-time Inventory Tracking" delay={0.6} />
                <FeatureRow text="Automated Ledger Management" delay={0.7} />
                <FeatureRow text="Wastage & Loss Analytics" delay={0.8} />
              </>
            )}
            {activeRole === 'distributor' && (
              <>
                <FeatureRow text="Direct Bulk Ordering" delay={0.6} />
                <FeatureRow text="Credit Limit Monitoring" delay={0.7} />
                <FeatureRow text="Instant Invoice Generation" delay={0.8} />
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Helper Component for the Feature List
const FeatureRow = ({ text, delay }) => (
  <motion.div 
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex items-center gap-4 text-slate-200"
  >
    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
      <CheckCircle2 size={16} className="text-white" />
    </div>
    <span className="font-bold text-sm tracking-wide">{text}</span>
  </motion.div>
);

export default AuthPage;