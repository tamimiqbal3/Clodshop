import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut, MessageSquare, Send } from 'lucide-react';
import { useStore, getApiUrl } from '../store/StoreContext';
import { motion, AnimatePresence } from 'motion/react';
const tamimProfile = 'https://support.tamimiq.shop/profile.jpg';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [supportMessage, setSupportMessage] = useState('');
  const [showSupportBubble, setShowSupportBubble] = useState(false);

  // Newsletter Subscription Form States
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleNewsletterSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus({ type: null, message: '' });

    const trimmedEmail = newsletterEmail.trim();
    if (!trimmedEmail) {
      setNewsletterStatus({ type: 'error', message: 'Email address is required.' });
      return;
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setNewsletterStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(getApiUrl('/api/newsletter/subscribe'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await response.json();
      if (response.ok) {
        setNewsletterStatus({ type: 'success', message: data.message || 'Thank you for subscribing!' });
        setNewsletterEmail('');
      } else {
        setNewsletterStatus({ type: 'error', message: data.error || 'Failed to subscribe.' });
      }
    } catch (err) {
      setNewsletterStatus({ type: 'error', message: 'Something went wrong. Please check your network connection.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // Show support message badge 1.5 seconds after loading
    const showTimer = setTimeout(() => {
      setShowSupportBubble(true);
    }, 1500);

    // Automatically hide after 8.5 seconds
    const hideTimer = setTimeout(() => {
      setShowSupportBubble(false);
    }, 8550);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);
  const { 
    cart, 
    currentUser, 
    promoCodes, 
    logout, 
    restrictedModalOpen, 
    setRestrictedModalOpen 
  } = useStore();
  const location = useLocation();

  // Clean representation of completely removing dark mode
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('theme');
  }, []);

  // Centered screen loading states
  const [isPresentLoading, setIsPresentLoading] = useState(false);

  useEffect(() => {
    setIsPresentLoading(true);
    
    const timer = setTimeout(() => {
      setIsPresentLoading(false);
    }, 700);

    return () => {
      clearTimeout(timer);
    };
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: "Tamim's Shop", path: '/store/shop' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#fafafa] text-gray-900 selection:bg-red-500 selection:text-white">
      {/* Global Page Transition Loader Overlaid in the Center */}
      <AnimatePresence>
        {isPresentLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[9999] bg-[#fafafa]/95 backdrop-blur-md flex flex-col items-center justify-center cursor-wait select-none"
          >
            <div className="flex flex-col items-center space-y-6">
              {/* 2x2 grid representing °° and °° */}
              <div className="grid grid-cols-2 gap-3 w-10 h-10">
                <motion.div 
                  className="w-3.5 h-3.5 bg-red-600 rounded-full shadow-sm"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0 }}
                />
                <motion.div 
                  className="w-3.5 h-3.5 bg-red-600 rounded-full shadow-sm"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.22 }}
                />
                <motion.div 
                  className="w-3.5 h-3.5 bg-red-600 rounded-full shadow-sm"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.66 }}
                />
                <motion.div 
                  className="w-3.5 h-3.5 bg-red-600 rounded-full shadow-sm"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.44 }}
                />
              </div>
              <div className="text-center">
                <span className="font-display font-black text-lg tracking-wider text-gray-800 uppercase block">
                  Tamim Iqbal
                </span>
                <span className="block text-[10px] font-mono tracking-widest text-red-500 mt-1 font-bold animate-pulse">
                  LOADING...
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform shadow-md shadow-red-500/10 border border-gray-100">
                  <img src={tamimProfile} alt="Tamim Iqbal" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <span className="font-display font-black text-lg tracking-tight hidden sm:block bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Tamim's Shop
                </span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-red-500 ${
                    location.pathname === link.path || (location.pathname.startsWith('/store') && link.path.startsWith('/store')) ? 'text-red-600 font-semibold' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
                <Link to="/cart" className="relative group p-2 hover:bg-gray-50 rounded-full transition-colors">
                  <ShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-red-600 transition-colors" />
                  {cart.length > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                      {cart.reduce((acc, item) => acc + item.quantity, 0)}
                    </span>
                  )}
                </Link>
                
                {currentUser ? (
                  <div className="flex items-center gap-2">
                    {(currentUser.isAdmin || currentUser.email === 'admin@tamimiqbal.com') && (
                      <Link to="/admin" className="hidden md:flex items-center gap-2 text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-full transition-colors text-sm font-bold border border-red-100">
                        <User className="w-4 h-4" />
                        <span>Admin</span>
                      </Link>
                    )}
                    <Link to="/dashboard" className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-gray-900 px-3 py-1.5 rounded-full transition-colors text-sm font-medium border border-gray-200">
                      <User className="w-4 h-4" />
                      <span>{(currentUser.isAdmin || currentUser.email === 'admin@tamimiqbal.com') ? 'My Dashboard' : 'Dashboard'}</span>
                    </Link>
                    <button onClick={logout} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors cursor-pointer" title="Log out">
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  <Link to="/auth" className="text-sm font-medium text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-full transition-colors shadow-sm shadow-red-500/20">
                    Login
                  </Link>
                )}
              </div>
            </div>

            {/* Mobile Actions (menu trigger) */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 pr-0 cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 flex flex-col space-y-4 shadow-xl">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium text-gray-800 hover:text-red-600 py-2 border-b border-gray-50"
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="pt-4 flex flex-col gap-4">
                  <Link 
                    to="/cart" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex justify-between items-center bg-gray-50 p-3 rounded-xl text-gray-700"
                  >
                    <div className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5" />
                      <span className="font-medium">Cart</span>
                    </div>
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs font-bold">
                      {cart.reduce((acc, item) => acc + item.quantity, 0)} items
                    </span>
                  </Link>
                  {currentUser ? (
                    <div className="flex flex-col gap-2">
                      {(currentUser.isAdmin || currentUser.email === 'admin@tamimiqbal.com') && (
                        <Link 
                          to="/admin"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl font-bold w-full"
                        >
                          <User className="w-5 h-5" />
                          Admin Panel
                        </Link>
                      )}
                      <Link 
                        to="/dashboard"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-2 bg-gray-50 text-gray-800 px-4 py-3 rounded-xl font-medium w-full"
                      >
                        <User className="w-5 h-5" />
                        {(currentUser.isAdmin || currentUser.email === 'admin@tamimiqbal.com') ? 'My Dashboard' : 'Dashboard'}
                      </Link>
                      <button 
                        onClick={() => {
                          logout();
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center justify-center gap-2 text-red-600 bg-white border border-red-100 hover:bg-red-50 px-4 py-3 rounded-xl font-semibold w-full transition-colors cursor-pointer"
                      >
                        <LogOut className="w-5 h-5" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <Link 
                      to="/auth" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="bg-red-600 text-white text-center px-4 py-3 rounded-xl font-medium w-full"
                    >
                      Login / Sign up
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex flex-col pt-4 md:pt-8 bg-[#fafafa] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="flex-grow flex flex-col"
          >
            {currentUser && currentUser.restricted && !currentUser.isAdmin && currentUser.email !== 'admin@tamimiqbal.com' && (location.pathname === '/dashboard' || location.pathname === '/cart') ? (
              <div className="flex-grow flex items-center justify-center p-6 bg-gray-50/50">
                <div id="account-restricted-card" className="max-w-md w-full bg-white rounded-3xl border border-rose-100 shadow-xl shadow-rose-500/5 p-8 text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-600" />
                  <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-rose-600 border border-rose-100/50">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 tracking-tight font-display">Account Restricted</h2>
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                    Your account is restricted. <br />
                    Please contact our support for more information or to appeal this status.
                  </p>
                  <div className="bg-rose-50/50 rounded-2xl p-4 border border-rose-100/30 mb-6">
                    <span className="block text-[10px] uppercase font-mono font-bold tracking-wider text-rose-400 mb-1">Contact Email</span>
                    <a href="mailto:support@tamimiq.shop" className="text-rose-600 font-semibold hover:underline text-sm font-mono block">
                      support@tamimiq.shop
                    </a>
                  </div>
                  <Link to="/store/shop" className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-gray-100 px-4 py-2.5 rounded-xl border border-gray-200 transition-colors cursor-pointer">
                    Return to Shop
                  </Link>
                </div>
              </div>
            ) : (
              children
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 md:px-8 text-center sm:flex sm:justify-between sm:items-center space-y-3 sm:space-y-0">
          <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
            © 2026 Tamim Iqbal. All Rights Reserved.
          </p>
          <div className="flex justify-center gap-6 text-xs font-bold text-gray-400 animate-fade-in">
            <Link to="/store/shop" className="hover:text-red-500 transition-colors">Our Shop</Link>
            <Link to="/contact" className="hover:text-red-500 transition-colors">Contact Support</Link>
            <a href="mailto:support@tamimiq.shop" className="hover:text-red-500 transition-colors">support@tamimiq.shop</a>
          </div>
        </div>
      </footer>

      {/* Global Restriction Popup Modal */}
      <AnimatePresence>
        {restrictedModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full border border-rose-100 shadow-2xl text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-rose-600" />
              <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-5 text-rose-600 border border-rose-100/50">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 font-display">Account Restricted</h3>
              <p className="text-xs text-gray-600 mb-6 leading-relaxed font-medium">
                Your account is restricted. <br />
                Please contact support to resolve this issue.
              </p>
              <div className="bg-rose-50/50 rounded-2xl p-3.5 border border-rose-100/40 mb-6 font-mono">
                <span className="block text-[9px] uppercase font-bold tracking-wider text-rose-400 mb-0.5">Contact Email</span>
                <a href="mailto:support@tamimiq.shop" className="text-rose-600 font-bold hover:underline text-xs">
                  support@tamimiq.shop
                </a>
              </div>
              <button 
                onClick={() => setRestrictedModalOpen(false)}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors cursor-pointer shadow-lg shadow-rose-600/10"
              >
                Understood
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Messenger Support Widget directly linked to WhatsApp */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
        {/* WhatsApp Chat Card Popup */}
        <AnimatePresence>
          {isSupportOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white rounded-3xl w-80 sm:w-88 shadow-2xl border border-gray-100 overflow-hidden flex flex-col pointer-events-auto mb-4"
              id="whatsapp-chat-card"
            >
              {/* WhatsApp Green Header */}
              <div className="bg-gradient-to-r from-[#075E54] to-[#128C7E] p-4 text-white flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full border-2 border-white/30 overflow-hidden bg-white/10 shrink-0">
                    <img 
                      src={tamimProfile} 
                      alt="Support Desk" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#128C7E] rounded-full"></span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-extrabold text-sm leading-tight tracking-tight">Tamim's Shop Support</h4>
                    <p className="text-[10px] text-emerald-100 font-medium font-mono animate-pulse">● Active Support Center</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsSupportOpen(false)}
                  className="text-white/60 hover:text-white p-1.5 rounded-full transition-colors hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Body (WhatsApp Wallpaper Mock) */}
              <div className="flex-1 bg-[#efeae2] p-4 text-xs space-y-4 max-h-64 overflow-y-auto relative" style={{ backgroundImage: 'radial-gradient(#dfdad0 1.2px, transparent 1.2px)', backgroundSize: '16px 16px' }}>
                <div className="bg-white text-gray-800 p-3.5 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-left border border-gray-150 relative">
                  <p className="font-semibold text-gray-950 mb-1 font-mono text-[10px] text-[#128C7E]">Official Support Team</p>
                  <p className="leading-relaxed text-gray-800 font-semibold">
                    আসসালামু আলাইকুম! Tamim's Shop সাপোর্ট টিমে আপনাকে স্বাগতম। আমরা আপনাকে কীভাবে সহযোগিতা করতে পারি?
                  </p>
                  <p className="leading-relaxed text-gray-600 mt-1 text-[11px]">
                    নিচের বক্সে আপনার প্রশ্নটি লিখে সরাসরি আমাদের অফিশিয়াল হোয়াটসঅ্যাপ হেল্পডেস্কে পাঠিয়ে দিন।
                  </p>
                  <span className="block text-[9px] text-gray-400 text-right mt-2 font-mono">Just now</span>
                </div>
              </div>

              {/* Chat Input Field */}
              <div className="bg-white p-3 border-t border-gray-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="আপনার মেসেজটি এখানে লিখুন..."
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (supportMessage.trim()) {
                        const encoded = encodeURIComponent(supportMessage.trim());
                        window.open(`https://wa.me/8801734595704?text=Assalamualaikum!%20${encoded}`, '_blank', 'noopener,noreferrer');
                        setSupportMessage('');
                        setIsSupportOpen(false);
                      }
                    }
                  }}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#128C7E] font-medium"
                />
                <button
                  onClick={() => {
                    if (supportMessage.trim()) {
                      const encoded = encodeURIComponent(supportMessage.trim());
                      window.open(`https://wa.me/8801734595704?text=Assalamualaikum!%20${encoded}`, '_blank', 'noopener,noreferrer');
                      setSupportMessage('');
                      setIsSupportOpen(false);
                    }
                  }}
                  disabled={!supportMessage.trim()}
                  className="w-9 h-9 bg-gradient-to-tr from-[#075E54] to-[#128C7E] text-white rounded-full flex items-center justify-center shadow-lg disabled:opacity-40 transition-opacity hover:scale-105 active:scale-95 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Bubble Trigger Button */}
        <div className="relative mt-auto">
          <span className="absolute -inset-2 bg-emerald-500/20 rounded-full animate-ping pointer-events-none opacity-80 duration-1000"></span>
          <span className="absolute -inset-4 bg-emerald-100/10 rounded-full animate-pulse pointer-events-none opacity-50"></span>
          
          <motion.button
            onClick={() => setIsSupportOpen(!isSupportOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-gradient-to-tr from-emerald-500 via-[#25D366] to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/35 relative cursor-pointer pointer-events-auto mt-auto border border-white/20"
            id="whatsapp-floating-bubble"
            title="Chat in WhatsApp Support"
          >
            <div className="relative flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full animate-pulse flex items-center justify-center"></span>
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Layout;
