import React, { useEffect, useState } from 'react';
import { useStore } from '../store/StoreContext';
import { Navigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Download, Clock, CheckCircle2, PlayCircle,
  Award, Calendar, BookOpen, Receipt, ArrowRight, Video, 
  Bookmark, Compass, HelpCircle, Shield, ExternalLink,
  Flame, Sparkles, LogOut, CheckSquare, Plus, Trash2, Heart,
  Monitor, Star
} from 'lucide-react';
import { toast } from 'react-hot-toast';
const tamimProfile = 'https://support.tamimiq.shop/profile.jpg';

export const Invoice: React.FC<{ order: any, user: any }> = ({ order, user }) => {
  const handleDownload = () => {
    window.print();
  };

  const displayName = order.customerName || user?.name || 'Customer';
  const displayEmail = order.customerEmail || user?.email || '-';

  return (
    <div className="bg-white border text-left border-gray-150 rounded-[2.5rem] p-6 sm:p-8 mb-4 shadow-2xl overflow-hidden relative max-w-lg mx-auto border-t-8 border-t-red-650">
      {/* Print only styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .invoice-container, .invoice-container * { visibility: visible; }
          .invoice-container { position: absolute; left: 0; top: 0; width: 100%; border: none; box-shadow: none; padding: 10px; }
          .no-print { display: none !important; }
        }
      `}</style>
      
      <div className="invoice-container space-y-5">
        {/* Top Header */}
        <div className="flex justify-between items-start gap-4">
          <div>
            <span className="text-[9px] uppercase font-black tracking-widest text-[#128C7E] bg-emerald-50 border border-emerald-100/60 px-2.5 py-1 rounded-full inline-block mb-2 font-mono">Invoice Receipt</span>
            <h2 className="text-xl font-black text-gray-950 tracking-tight leading-none font-display">Tamim's Shop</h2>
            <p className="text-[10px] text-gray-400 mt-1 font-mono tracking-wide">support@tamimiq.shop</p>
          </div>
          <div className="text-right flex flex-col items-end">
            <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full inline-flex items-center gap-1 uppercase tracking-widest shadow-sm">
              Paid ✓
            </span>
            <span className="text-[10px] font-mono font-bold text-gray-500 mt-2 bg-gray-50 border border-gray-200/60 px-2.5 py-0.5 rounded-lg">
              #{order.id?.slice(-8).toUpperCase() || order.id}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100/90"></div>

        {/* Billing Info Table */}
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-1">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-mono">Billed To</p>
            <p className="font-black text-gray-955 text-sm leading-tight">{displayName}</p>
            <p className="text-gray-500 font-medium break-all">{displayEmail}</p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-mono">Payment Details</p>
            <p className="font-black text-gray-900">
              <span className="text-red-650 font-black">{order.paymentMethod}</span> ({order.paymentNumber || 'N/A'})
            </p>
            <p className="text-gray-500 font-mono text-[10px] leading-tight">TxID: {order.transactionId || 'N/A'}</p>
            <p className="text-gray-400 text-[10px] font-medium">{order.date ? format(new Date(order.date), 'MMM dd, yyyy, h:mm a') : ''}</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100/90"></div>

        {/* Purchase summary */}
        <div>
          <p className="text-[9px] font-black text-gray-404 text-gray-400 uppercase tracking-widest mb-2.5 font-mono">Purchased items</p>
          <div className="bg-gray-50/50 rounded-2xl border border-gray-100 overflow-hidden shadow-inner">
            <div className="p-4 space-y-3.5">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="space-y-0.5 max-w-[70%]">
                    <p className="font-extrabold text-gray-950 leading-snug">{item.name}</p>
                    <span className="text-[8.5px] font-mono tracking-widest font-black uppercase bg-white border border-gray-150 px-2 py-0.5 rounded text-gray-500">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-400 text-[10px]">Qty: {item.quantity}</p>
                    <p className="font-black text-gray-950 mt-0.5">৳{Number(item.price || 0).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-100/35 border-t border-gray-100/90 p-4 flex justify-between items-center">
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest font-mono">Grand Total (BDT)</span>
              <span className="text-lg font-black text-gray-950 tracking-tight font-mono">৳{Number(order.total || 0).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Support note & signature */}
        <div className="pt-4 border-t border-gray-100/90 flex justify-between items-end gap-4">
          <p className="text-[9.5px] text-gray-450 font-medium leading-normal max-w-[65%] text-gray-400">
            Welcome to our premium cohorts! Direct support is always at your disposal at <span className="font-bold text-gray-750">support@tamimiq.shop</span>.
          </p>
          <div className="text-right shrink-0">
            <p className="font-mono italic text-[11px] text-red-650 font-black leading-tight select-none tracking-wide">Tamim Iqbal</p>
            <p className="text-[8px] uppercase font-black text-gray-400 tracking-widest font-mono">Instructor</p>
          </div>
        </div>
      </div>
      
      <button 
        onClick={handleDownload}
        className="no-print absolute top-6 right-6 bg-white hover:bg-gray-50 text-gray-500 p-2.5 rounded-xl transition-all border border-gray-200 hover:border-gray-300 active:scale-95 shadow-sm inline-flex items-center justify-center cursor-pointer"
        title="Download / Print Invoice"
      >
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
};

const Dashboard = () => {
  const { currentUser, orders, courses, logout } = useStore();
  const [activeTab, setActiveTab] = useState<'classes' | 'orders' | 'notes'>('classes');
  const [viewingInvoiceOrder, setViewingInvoiceOrder] = useState<any | null>(null);
  const [viewingCourse, setViewingCourse] = useState<any | null>(null);
  const [playingVideo, setPlayingVideo] = useState<any | null>(null);
  
  // Custom states for Interactive Notes component (saves to localStorage)
  const [notes, setNotes] = useState<{ id: string; text: string; done: boolean }[]>(() => {
    try {
      const saved = localStorage.getItem(`dashboard_notes_${currentUser?.id}`);
      return saved ? JSON.parse(saved) : [
        { id: '1', text: 'কোর্সের প্রতিটি মডিউল শেষ করে প্র্যাক্টিস ফাইল জমা দিন।', done: false },
        { id: '2', text: 'অফিশিয়াল সাপোর্ট টিমের সাথে হেল্পডেস্কে কানেক্ট হোন।', done: true }
      ];
    } catch {
      return [];
    }
  });

  const [newNoteText, setNewNoteText] = useState('');

  const [completedVideos, setCompletedVideos] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`completed_vids_${currentUser?.id}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`dashboard_notes_${currentUser.id}`, JSON.stringify(notes));
    }
  }, [notes, currentUser]);

  const addNote = () => {
    if (!newNoteText.trim()) return;
    const newNote = {
      id: Date.now().toString(),
      text: newNoteText.trim(),
      done: false
    };
    setNotes([newNote, ...notes]);
    setNewNoteText('');
    toast.success('Task/Note successfully added!');
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(n => n.id !== id));
    toast.success('Task deleted');
  };

  const toggleNoteDone = (id: string) => {
    setNotes(notes.map(n => n.id === id ? { ...n, done: !n.done } : n));
  };

  const toggleVideoWatched = (vidId: string) => {
    const updated = { ...completedVideos, [vidId]: !completedVideos[vidId] };
    setCompletedVideos(updated);
    if (currentUser) {
      localStorage.setItem(`completed_vids_${currentUser.id}`, JSON.stringify(updated));
    }
    toast.success(updated[vidId] ? "Session marked as completed" : "Session marked as incomplete");
  };

  if (!currentUser) {
    return <Navigate to="/auth" />;
  }

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})/);
    if (ytMatch && ytMatch[1]) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;
    }
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch && driveMatch[1]) {
      return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    }
    return url;
  };

  const userOrders = orders.filter(o => o.userId === currentUser.id).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const pendingOrders = userOrders.filter(o => o.status === 'pending');
  const approvedOrders = userOrders.filter(o => o.status === 'approved');
  
  // Extract purchased courses
  const purchasedCourseItems = approvedOrders.flatMap(o => o.items).filter(i => i.type === 'course');
  const ownedCourseIds = Array.from(new Set(purchasedCourseItems.map(item => item.id)));
  const ownedCourses = courses.filter(c => ownedCourseIds.includes(c.id));

  // Video progress calculations
  const calculateCourseProgress = (course: any) => {
    if (!course.videos || course.videos.length === 0) return 0;
    const completedCount = course.videos.filter((vid: any) => completedVideos[vid.id]).length;
    return Math.round((completedCount / course.videos.length) * 100);
  };

  // Enrolled total video count
  const totalOwnedVideos = ownedCourses.reduce((sum, c) => sum + (c.videos?.length || 0), 0);
  const totalCompletedVideos = Object.keys(completedVideos).filter(vidId => {
    // Make sure the video belongs to currently owned courses
    return ownedCourses.some(c => c.videos?.some((v: any) => v.id === vidId));
  }).length;
  
  const overallProgressPercentage = totalOwnedVideos > 0 ? Math.round((totalCompletedVideos / totalOwnedVideos) * 100) : 0;

  // Let's create an elegant study streak metric based on courses owned
  const mockStudyStreak = ownedCourses.length > 0 ? 5 : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 text-slate-800">
      
      {/* 1. Welcoming Hero Section: visually spectacular & personal */}
      <div className="relative rounded-[2.5rem] bg-gradient-to-br from-gray-950 via-gray-900 to-[#1e0707] text-white p-6 sm:p-10 mb-8 overflow-hidden border border-white/[0.04] shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-655 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4.5">
            {/* Elegant Premium Glow Avatar */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-rose-500 p-[3px] shadow-xl shadow-red-500/20 shrink-0">
              <div className="w-full h-full bg-gray-950 rounded-[13px] flex items-center justify-center font-black text-xl text-white font-mono tracking-widest uppercase">
                {currentUser?.name?.slice(0, 2) || 'US'}
              </div>
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black tracking-widest text-red-400 uppercase bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full font-mono">
                  VIP Academic Member
                </span>
                {mockStudyStreak > 0 && (
                  <span className="text-[10px] font-black tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full font-mono flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 fill-amber-500/40 text-amber-500 animate-pulse" />
                    {mockStudyStreak}-Day Streak
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-white mt-1.5 leading-none">
                Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-red-100 to-rose-300">{currentUser.name}</span>!
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1.5 font-medium">
                Manage your academic learning modules, track order history, and access technical supports.
              </p>
            </div>
          </div>
          
          <div className="text-left md:text-right flex flex-col md:items-end justify-between self-stretch md:self-auto border-t border-white/5 md:border-0 pt-4 md:pt-0">
            <div className="mb-2">
              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest font-mono">Today's Date</p>
              <p className="text-sm font-semibold text-white/90 font-mono mt-0.5">{format(new Date(), 'EEEE, MMM d, yyyy')}</p>
            </div>
            
            {/* Quick action: Logout */}
            <button 
              onClick={logout}
              className="mt-1 self-start md:self-auto text-slate-400 hover:text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-xl border border-white/5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Structured modern statistical dashboard overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Active Cohorts</p>
              <p className="text-3xl font-black text-gray-950 mt-1">{ownedCourses.length}</p>
            </div>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-2xl">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-[11px] text-gray-400 font-bold">
            <span className="text-emerald-600 font-extrabold flex items-center">100% Secure</span>
            <span>lifetime access granted.</span>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Completed Orders</p>
              <p className="text-3xl font-black text-gray-950 mt-1">{approvedOrders.length}</p>
            </div>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-2xl">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-[11px] text-gray-400 font-bold">
            <span className="text-slate-650 text-emerald-600 font-black">All Paid Verified</span>
            <span>receipts available.</span>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Pending Audits</p>
              <p className="text-3xl font-black text-gray-950 mt-1">{pendingOrders.length}</p>
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-650 rounded-2xl">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-[11px] text-gray-400 font-bold">
            <span className="text-amber-600 font-extrabold">Instant Approval</span>
            <span>within 15 mins.</span>
          </div>
        </div>

        {/* Course Completion Progress Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm text-left relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-red-550/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Learning Progress</p>
              <p className="text-3xl font-black text-gray-950 mt-1 font-mono">{overallProgressPercentage}%</p>
            </div>
            <div className="p-2.5 bg-red-50 text-red-650 rounded-2xl">
              <Award className="w-5 h-5 animate-bounce" />
            </div>
          </div>
          {/* Custom Visual progress bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden p-[1px]">
              <div 
                className="bg-gradient-to-r from-red-600 to-rose-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${overallProgressPercentage}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold mt-1.5 font-mono">
              <span>{totalCompletedVideos} Completed</span>
              <span>{totalOwnedVideos} Lessons Total</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Operational columns & interface */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
         
         {/* Navigation Control Column (lg:col-span-3) */}
         <div className="lg:col-span-3 space-y-5">
            
            {/* Elegant Nav Buttons */}
            <div className="bg-white border border-gray-100 rounded-[2.2rem] p-4.5 space-y-1.5 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono px-3.5 mb-2.5 text-left">Workspace Nav</p>
              
              <button 
                onClick={() => { setActiveTab('classes'); setViewingCourse(null); }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm tracking-tight transition-all cursor-pointer ${
                  activeTab === 'classes' 
                    ? 'bg-red-650 hover:bg-red-700 text-white shadow-xl shadow-red-500/10' 
                    : 'text-gray-655 hover:text-gray-950 hover:bg-gray-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <PlayCircle className="w-4.5 h-4.5" />
                  <span>Classes & Portals</span>
                </div>
                {ownedCourses.length > 0 && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeTab === 'classes' ? 'bg-white/25 text-white' : 'bg-gray-100 text-gray-700'}`}>
                    {ownedCourses.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => { setActiveTab('orders'); setViewingInvoiceOrder(null); }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm tracking-tight transition-all cursor-pointer ${
                  activeTab === 'orders' 
                    ? 'bg-red-650 hover:bg-red-700 text-white shadow-xl shadow-red-500/10' 
                    : 'text-gray-655 hover:text-gray-950 hover:bg-gray-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Receipt className="w-4.5 h-4.5" />
                  <span>Order & Billing</span>
                </div>
                {userOrders.length > 0 && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeTab === 'orders' ? 'bg-white/25 text-white' : 'bg-gray-100 text-gray-700'}`}>
                    {userOrders.length}
                  </span>
                )}
              </button>

              <button 
                onClick={() => setActiveTab('notes')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-xs sm:text-sm tracking-tight transition-all cursor-pointer ${
                  activeTab === 'notes' 
                    ? 'bg-red-650 hover:bg-red-700 text-white shadow-xl shadow-red-500/10' 
                    : 'text-gray-655 hover:text-gray-950 hover:bg-gray-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckSquare className="w-4.5 h-4.5" />
                  <span>Study Tasks & Notes</span>
                </div>
                {notes.filter(n => !n.done).length > 0 && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeTab === 'notes' ? 'bg-white/25 text-white' : 'bg-amber-100 text-amber-700'}`}>
                    {notes.filter(n => !n.done).length}
                  </span>
                )}
              </button>
            </div>

            {/* Profile Credentials block */}
            <div className="bg-slate-50 p-6 rounded-[2.2rem] text-left text-xs border border-slate-100/85 relative overflow-hidden group shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-200/20 rounded-full blur-2xl"></div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest font-mono mb-3">Academic credentials</p>
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gray-200/50 flex items-center justify-center font-bold text-gray-700 shrink-0">
                    ID
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-gray-400 font-extrabold uppercase">Member ID</p>
                    <p className="font-mono text-gray-800 font-bold truncate">#{currentUser.id?.slice(-12).toUpperCase()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gray-200/50 flex items-center justify-center font-bold text-gray-700 shrink-0">
                    @
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-gray-400 font-extrabold uppercase">Primary Email</p>
                    <p className="font-semibold text-gray-800 truncate" title={currentUser.email}>{currentUser.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold shrink-0">
                    🔥
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-gray-400 font-extrabold uppercase">Cohort Status</p>
                    <p className="font-extrabold text-[#128C7E]">Active Learning Node</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Support Center Widget */}
            <div className="bg-gradient-to-br from-[#075E54] to-[#128C7E] text-white p-6 rounded-[2.2rem] space-y-4 text-left shadow-lg">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[8.5px] font-black uppercase tracking-widest font-mono">Verified Helpdesk</span>
              </div>
              <div>
                <h4 className="font-extrabold text-white text-base tracking-tight leading-snug">Tamim's Shop Support</h4>
                <p className="text-emerald-100 text-[11px] leading-relaxed mt-1 font-medium">যেকোনো কোর্স অ্যাক্সেস, পেমেন্ট অথবা টেকনিক্যাল সমস্যার সহায়তায় অফিশিয়াল হোয়াটসঅ্যাপ সাপোর্টে নক দিন।</p>
              </div>
              <a 
                href="https://wa.me/8801734595704?text=Assalamualaikum!%20I%20need%20academic%20technical%20support%20on%20my%20enrolled%20courses." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full bg-white hover:bg-emerald-50 text-[#075E54] font-extrabold text-xs py-3 rounded-2xl block text-center shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99]"
              >
                Connect to Live Support
              </a>
            </div>

         </div>
 
         {/* Active Frame Workspace Column (lg:col-span-9) */}
         <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: Classes & Portals */}
              {activeTab === 'classes' && (
                <motion.div
                  key="classes-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {viewingCourse ? (
                    <div className="bg-white border border-gray-100 rounded-[2.5rem] p-6 text-left shadow-sm">
                      
                      {/* Inner course header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-6">
                        <div className="flex items-center gap-3.5">
                          <button 
                            onClick={() => { setViewingCourse(null); setPlayingVideo(null); }} 
                            className="bg-gray-50 hover:bg-gray-150 border border-gray-200 text-gray-700 p-2.5 rounded-full transition-all flex items-center justify-center cursor-pointer shadow-sm hover:scale-105 active:scale-95"
                            title="Back"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3.5" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <div>
                            <span className="text-[9px] font-black text-red-650 uppercase tracking-widest font-mono">Workspace Room</span>
                            <h3 className="font-extrabold text-lg sm:text-xl text-gray-950 tracking-tight">{viewingCourse.title}</h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-red-500/[0.03] border border-red-500/10 px-4 py-2 rounded-2xl">
                          <span className="text-[11px] font-mono font-black text-red-650">{calculateCourseProgress(viewingCourse)}% Watched</span>
                          <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden p-[1px]">
                            <div className="h-full bg-red-650 rounded-full transition-all duration-500" style={{ width: `${calculateCourseProgress(viewingCourse)}%` }}></div>
                          </div>
                        </div>
                      </div>

                      {/* Lesson Player Split Section */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                         
                         {/* Player on the left */}
                         <div className="md:col-span-8 space-y-4">
                            {playingVideo ? (
                              <div className="bg-slate-950 rounded-[2rem] overflow-hidden relative border border-slate-900 shadow-xl">
                                <div className="aspect-video relative w-full">
                                  <iframe
                                    src={getEmbedUrl(playingVideo.url)}
                                    className="absolute top-0 left-0 w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                  ></iframe>
                                </div>
                                <div className="p-4 bg-slate-900 text-white flex justify-between items-center gap-4">
                                  <div className="min-w-0">
                                    <p className="text-[9px] text-[#25D366] uppercase font-black tracking-widest font-mono animate-pulse">● Active Session Video</p>
                                    <h4 className="font-extrabold text-sm text-slate-100 truncate">{playingVideo.title}</h4>
                                  </div>
                                  <button
                                    onClick={() => toggleVideoWatched(playingVideo.id)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-all ${
                                      completedVideos[playingVideo.id]
                                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/10'
                                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700'
                                    }`}
                                  >
                                    {completedVideos[playingVideo.id] ? 'Completed ✓' : 'Mark Completed'}
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="aspect-video bg-gray-950 rounded-[2rem] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden group border border-slate-900 shadow-inner">
                                 <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/5 rounded-full blur-3xl"></div>
                                 <div className="w-16 h-16 rounded-full bg-slate-905 bg-slate-900/50 flex items-center justify-center border border-white/5 shadow-2xl mb-4 group-hover:scale-105 transition-transform">
                                   <PlayCircle className="w-8 h-8 text-white/90" />
                                 </div>
                                 <h4 className="text-white text-base font-extrabold tracking-tight">Please select a video session</h4>
                                 <p className="text-slate-500 text-xs mt-1.5 max-w-xs leading-relaxed font-semibold">Pick any video from the lesson checklist panel on the right sidebar to start streaming.</p>
                                 {(!viewingCourse.videos || viewingCourse.videos.length === 0) && viewingCourse.videoUrl && (
                                   <a 
                                     href={viewingCourse.videoUrl} 
                                     target="_blank" 
                                     rel="noreferrer" 
                                     className="mt-5 inline-flex items-center gap-2 bg-red-650 hover:bg-red-700 text-white text-xs px-5 py-2.5 rounded-full font-black tracking-wider uppercase transition-all shadow-lg shadow-red-650/15"
                                   >
                                     <span>Access Classroom URL</span>
                                     <ExternalLink className="w-4 h-4" />
                                   </a>
                                 )}
                              </div>
                            )}

                            {/* Standard lesson description block */}
                            <div className="bg-gray-50/50 rounded-3xl p-6 border border-gray-100">
                              <h4 className="font-black text-gray-950 text-xs uppercase tracking-widest font-mono mb-2">Service Details & Description</h4>
                              <p className="text-gray-700 text-xs sm:text-sm leading-relaxed font-medium">{viewingCourse.description}</p>
                              
                              {viewingCourse.benefits && viewingCourse.benefits.length > 0 && (
                                <div className="mt-5 pt-5 border-t border-gray-100">
                                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest font-mono mb-2.5">Key Deliverables:</p>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {viewingCourse.benefits.map((benefit: string, index: number) => (
                                      <div key={index} className="flex items-center gap-2 text-xs text-gray-700 font-bold bg-white border border-gray-100 p-2.5 rounded-xl">
                                        <span className="w-2 h-2 bg-[#25D366] rounded-full shrink-0"></span>
                                        <span>{benefit}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                         </div>

                         {/* Playlist checklist sidebar */}
                         <div className="md:col-span-4">
                            <div className="border border-gray-100 rounded-3xl overflow-hidden bg-white shadow-sm">
                              <div className="bg-gray-50/60 p-4 border-b border-gray-100 flex items-center justify-between">
                                <span className="text-[11px] font-black text-gray-600 uppercase tracking-widest font-mono">Sessions List</span>
                                <span className="text-[10px] bg-red-50 text-red-650 px-2.5 py-1 rounded-full font-black font-mono shadow-sm">
                                  {viewingCourse.videos?.length || 0} Modules
                                </span>
                              </div>

                              <div className="divide-y divide-gray-50 max-h-[380px] overflow-y-auto">
                                {(!viewingCourse.videos || viewingCourse.videos.length === 0) ? (
                                  <div className="p-8 text-center text-xs text-gray-400 font-semibold font-mono">
                                    <p>No lectures loaded yet.</p>
                                  </div>
                                ) : (
                                  viewingCourse.videos.map((vid: any, i: number) => {
                                    const isCurrent = playingVideo?.id === vid.id;
                                    const isCompleted = !!completedVideos[vid.id];
                                    return (
                                      <div 
                                        key={vid.id || i}
                                        onClick={() => setPlayingVideo(vid)}
                                        className={`p-3.5 text-left cursor-pointer transition-all flex gap-3 items-start ${
                                          isCurrent ? 'bg-red-500/[0.03] text-gray-950 border-l-4 border-red-650' : 'hover:bg-slate-50/50'
                                        }`}
                                      >
                                        <button 
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            toggleVideoWatched(vid.id);
                                          }}
                                          className={`w-5 h-5 rounded-lg border transition-all mt-0.5 shrink-0 flex items-center justify-center font-bold text-[11px] ${
                                            isCompleted 
                                              ? 'bg-emerald-500 border-emerald-500 text-white' 
                                              : 'border-gray-300 hover:border-gray-400 bg-white'
                                          }`}
                                        >
                                          {isCompleted ? '✓' : ''}
                                        </button>
                                        <div className="min-w-0 flex-1">
                                          <p className={`text-xs font-extrabold tracking-tight leading-snug truncate ${isCurrent ? 'text-red-700' : 'text-gray-800'}`}>
                                            {vid.title}
                                          </p>
                                          <p className="text-[9px] text-gray-400 font-mono mt-0.5 font-bold">Module Part {i + 1}</p>
                                        </div>
                                      </div>
                                    );
                                  })
                                )}
                              </div>
                            </div>
                         </div>

                      </div>
                    </div>
                  ) : (
                    // GRID VIEW OF ENROLLED COURSES
                    <div>
                      <h3 className="font-extrabold text-gray-950 text-lg mb-4 text-left flex items-center gap-2.5 tracking-tight font-display">
                        <PlayCircle className="w-5.5 h-5.5 text-red-650" /> Active Academic Classrooms
                      </h3>
                      
                      {ownedCourses.length === 0 ? (
                        <div className="bg-white border border-gray-150 rounded-[2.5rem] p-12 text-center flex flex-col items-center shadow-sm">
                          <Compass className="w-10 h-10 text-gray-300 mb-4" />
                          <h4 className="font-extrabold text-gray-900 text-base tracking-tight mb-1">No enrolled classrooms found</h4>
                          <p className="text-gray-400 max-w-sm text-xs mt-1 mb-6 leading-relaxed font-semibold">You currently don't own any video courses or cohorts. Explore our academy courses block to secure membership.</p>
                          <Link to="/store/courses" className="bg-gray-950 hover:bg-red-650 text-white text-xs font-black tracking-wider uppercase px-6 py-3 rounded-2xl transition-all shadow-md">
                            Browse Courses & Cohorts
                          </Link>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {ownedCourses.map(course => {
                            const progress = calculateCourseProgress(course);
                            return (
                              <div 
                                key={course.id} 
                                onClick={() => setViewingCourse(course)}
                                className="bg-white border border-gray-100 hover:border-red-200/50 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col group text-left"
                              >
                                <div className="aspect-video relative bg-slate-900 overflow-hidden">
                                  <img 
                                    src={course.imageUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60'} 
                                    alt={course.title}
                                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" 
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="absolute top-3 left-3 bg-gray-900/40 text-white backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black font-mono tracking-wider uppercase border border-white/5">
                                    Approved
                                  </div>
                                </div>
                                <div className="p-5 flex-grow flex flex-col justify-between">
                                  <div>
                                    <h4 className="font-extrabold text-gray-950 text-base leading-snug line-clamp-1 tracking-tight group-hover:text-red-650 transition-colors">{course.title}</h4>
                                    <p className="text-xs text-gray-450 line-clamp-2 mt-1.5 font-medium leading-relaxed text-gray-500">{course.description}</p>
                                  </div>
                                  <div className="mt-5 pt-4 border-t border-gray-100/90 flex justify-between items-center text-[11px] text-gray-400 font-bold">
                                    <span className="font-mono bg-gray-50 border border-gray-200/50 px-2.5 py-0.5 rounded-lg text-gray-500">{course.id?.slice(0, 8).toUpperCase()}</span>
                                    <div className="flex items-center gap-1.5">
                                      <span className="text-gray-950 font-black">{progress}% Completed</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {/* TAB 2: Order History */}
              {activeTab === 'orders' && (
                <motion.div
                  key="orders-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <h3 className="font-extrabold text-gray-950 text-lg text-left flex items-center gap-2.5 tracking-tight font-display">
                    <FileText className="w-5.5 h-5.5 text-red-650" /> Billing Transactions & History
                  </h3>

                  {userOrders.length === 0 ? (
                    <div className="bg-white border border-gray-150 rounded-[2.5rem] p-12 text-center">
                       <Receipt className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                       <h4 className="font-extrabold text-gray-900 text-sm tracking-tight mb-1">No transaction history found</h4>
                       <p className="text-xs text-gray-400 mt-1 max-w-xs mx-auto font-medium">Any items purchased via local payment gateways will appear instantly after matching admin audits.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userOrders.map(order => (
                        <div key={order.id} className="bg-white border border-gray-150 p-5 sm:p-6 rounded-[2rem] text-left hover:shadow-xs transition-all space-y-4">
                            
                            {/* Card Header */}
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-100 pb-4">
                               <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-[9px] text-gray-400 font-extrabold px-2 py-0.5 bg-gray-50 border border-gray-200/50 rounded-lg">ID: {order.id.slice(0, 12).toUpperCase()}</span>
                                    
                                    {order.status === 'approved' && (
                                      <span className="text-[10px] font-black px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full inline-flex items-center gap-1 uppercase tracking-wider font-mono">
                                        Approved ✓
                                      </span>
                                    )}
                                    {order.status === 'pending' && (
                                      <span className="text-[10px] font-black px-2.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-full inline-flex items-center gap-1 uppercase tracking-wider font-mono animate-pulse">
                                        Pending Verify
                                      </span>
                                    )}
                                    {order.status === 'rejected' && (
                                      <span className="text-[10px] font-black px-2.5 py-0.5 bg-rose-50 text-rose-700 border border-rose-100 rounded-full inline-flex items-center gap-1 uppercase tracking-wider font-mono">
                                        Declined
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-gray-400 mt-1.5 font-medium leading-none">
                                    Ordered on {format(new Date(order.date), 'MMM dd, yyyy • hh:mm a')}
                                  </p>
                               </div>

                               <div className="flex items-center gap-4.5 sm:justify-end">
                                  <div className="text-left sm:text-right">
                                    <span className="text-[9px] uppercase text-gray-400 font-black tracking-widest font-mono">Amount Paid</span>
                                    <p className="font-black text-base text-gray-950 font-mono">৳{Number(order.total || 0).toFixed(2)}</p>
                                  </div>
                                  
                                  {order.status === 'approved' && (
                                    <button 
                                      onClick={() => setViewingInvoiceOrder(order)} 
                                      className="text-xs font-extrabold py-2 px-3.5 border border-gray-200 rounded-xl hover:bg-gray-50 shadow-sm transition-all inline-flex items-center gap-1.5 bg-white cursor-pointer hover:border-gray-300"
                                    >
                                      <Receipt className="w-4 h-4 text-gray-500" />
                                      <span>Receive PDF Invoice</span>
                                    </button>
                                  )}
                               </div>
                            </div>

                            {/* Card Content */}
                            <div className="bg-gray-50/50 rounded-2xl p-4 sm:p-5 border border-gray-100/90 space-y-4 text-xs">
                               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-mono">Deliverables bound with order</p>
                               <ul className="space-y-2">
                                 {order.items.map((item: any) => (
                                   <li key={item.id} className="flex justify-between items-center bg-white border border-gray-100/80 p-3 rounded-xl shadow-sm">
                                      <div className="flex items-center gap-2.5">
                                         <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                                           {item.type}
                                         </span>
                                         <span className="font-extrabold text-gray-900">{item.name}</span>
                                         <span className="text-gray-400 font-bold">x{item.quantity}</span>
                                      </div>
                                      <span className="font-black text-gray-950 font-mono">৳{(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}</span>
                                   </li>
                                 ))}
                               </ul>
                               
                               <div className="pt-3 border-t border-gray-200/50 flex flex-wrap gap-x-5 gap-y-1.5 text-[11px] text-gray-500 font-bold">
                                 <span>Method: <strong className="text-red-650">{order.paymentMethod}</strong></span>
                                 <span>Account: <strong className="text-gray-800">{order.paymentNumber}</strong></span>
                                 <span>TrxID: <strong className="font-mono text-gray-900">{order.transactionId}</strong></span>
                               </div>
                            </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* INVOICE DIALOG MODAL */}
                  {viewingInvoiceOrder && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-sm overflow-y-auto">
                      <div className="relative my-8 w-full max-w-lg">
                         <button 
                           onClick={() => setViewingInvoiceOrder(null)} 
                           className="absolute -top-10 right-0 text-white hover:text-gray-300 p-2 text-xs transition-all flex items-center justify-center font-black uppercase tracking-wider cursor-pointer"
                           title="Close"
                         >
                           Close Receipt ×
                         </button>
                         <Invoice order={viewingInvoiceOrder} user={currentUser} />
                      </div>
                    </div>
                  )}

                </motion.div>
              )}

              {/* TAB 3: Study Tasks & Notes (Premium Interactive Checklist Applet) */}
              {activeTab === 'notes' && (
                <motion.div
                  key="notes-tab"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="bg-white border border-gray-100 rounded-[2.5rem] p-6 text-left shadow-sm">
                    <span className="text-[10px] font-black text-red-650 uppercase tracking-widest font-mono">Academic progress tracker</span>
                    <h3 className="font-extrabold text-xl sm:text-2xl text-gray-950 tracking-tight font-display mb-1.5">Interactive Study Checklist</h3>
                    <p className="text-xs text-gray-500 font-semibold leading-relaxed mb-6">কোর্সের ল্যাব প্রজেক্টস, রিভিশন ক্লাস অথবা প্র্যাক্টিস গোল সেট করে ট্র‍্যাক করুন সম্পূর্ণ অফলাইনে।</p>

                    {/* Add note input form */}
                    <div className="flex gap-2 mb-6">
                      <input
                        type="text"
                        placeholder="আপনার পরবর্তী স্টাডি গোল বা প্র্যাক্টিস টাস্ক লিখুন..."
                        value={newNoteText}
                        onChange={(e) => setNewNoteText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') addNote();
                        }}
                        className="flex-grow bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-xs text-gray-900 placeholder-gray-400 font-bold focus:outline-none focus:border-red-650"
                      />
                      <button
                        onClick={addNote}
                        className="bg-red-650 hover:bg-red-700 text-white px-5 rounded-2xl flex items-center justify-center font-black text-xs uppercase tracking-widest gap-1 shadow-md hover:scale-[1.01] active:scale-[0.99] transition-transform cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Goal</span>
                      </button>
                    </div>

                    {/* Checklist container */}
                    <div className="space-y-3">
                      {notes.length === 0 ? (
                        <div className="text-center py-10 text-gray-400">
                          <CheckSquare className="w-8 h-8 text-gray-200 mx-auto mb-2" />
                          <p className="text-xs font-semibold">কোনো টাস্ক এড করা নেই। উপরের বক্সে টাস্ক লিখে শুরু করুন।</p>
                        </div>
                      ) : (
                        notes.map(note => (
                          <div 
                            key={note.id}
                            className={`flex justify-between items-center p-4 rounded-2xl border transition-all ${
                              note.done 
                                ? 'bg-emerald-500/[0.02] border-emerald-100 text-gray-400' 
                                : 'bg-white border-gray-100 hover:border-gray-200 shadow-inner'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0 pr-4">
                              <button 
                                onClick={() => toggleNoteDone(note.id)}
                                className={`w-5 h-5 rounded border flex items-center justify-center font-bold text-xs shrink-0 ${
                                  note.done 
                                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm' 
                                    : 'bg-white border-gray-300'
                                }`}
                              >
                                {note.done ? '✓' : ''}
                              </button>
                              <span className={`text-xs font-bold leading-relaxed truncate ${note.done ? 'line-through text-gray-405 text-gray-400 font-medium' : 'text-gray-800'}`}>
                                {note.text}
                              </span>
                            </div>

                            <button 
                              onClick={() => deleteNote(note.id)}
                              className="text-gray-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete Goal"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Stats details inside note card */}
                    <div className="mt-8 pt-5 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-bold font-mono">
                      <span>Total Tasks: {notes.length}</span>
                      <span>Completed: {notes.filter(n => n.done).length}</span>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
         </div>

      </div>

    </div>
  );
};

export default Dashboard;
