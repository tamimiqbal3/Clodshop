import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Instagram, Send, ChevronDown, HelpCircle, Clock, MapPin, Sparkles, CheckCircle, ShieldCheck, Zap } from 'lucide-react';
import { useStore } from '../store/StoreContext';

const Contact = () => {
  const { submitContact } = useStore();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState('💡 Collaboration');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(formData.name && formData.email && formData.message) {
      submitContact({
        name: formData.name,
        email: formData.email,
        message: `[Inquiry: ${selectedInquiry}] ${formData.message}`
      });
      setIsSubmitted(true);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const inquiries = [
    { label: '💡 Collaboration', value: '💡 Collaboration', desc: 'Custom project / partnerships' },
    { label: '⚡ Store Support', value: '⚡ Store Support', desc: 'Purchase or access issues' },
    { label: '🧠 AI Consultancy', value: '🧠 AI Consultancy', desc: 'Generative software & agents' },
    { label: '💬 General Query', value: '💬 General Query', desc: 'Questions about academy courses' }
  ];

  const faqs = [
    {
      q: "How do I access my purchased shop items or courses?",
      a: "Once your payment is approved by our administration (usually within 10-30 minutes for manual bKash/Nagad), the courses and resource packages will become instantly accessible under your personal Dashboard page!"
    },
    {
      q: "Are the courses and digital merchandise refundable?",
      a: "Due to the digital nature of downloadable code materials, guidebooks, and video tutorials, all store sales are final. If you encounter any technical file issues, please reach out to us and we'll resolve it."
    },
    {
      q: "Do you offer custom AI consultancy or full-stack software development?",
      a: "Yes! Tamim is open to high-impact contract development, AI integration project consultancy, and community collaborations. Send a message with your project brief right here to start the discussion."
    },
    {
      q: "What are your standard support hours?",
      a: "Our core support team is active from 9:00 AM to 11:00 PM (GMT+6), 7 days a week. We aim to reply to all email requests and messages within a couple of business hours."
    },
    {
      q: "Is there direct 1-on-1 mentorship available?",
      a: "Yes, we periodically open specialized 1-on-1 online engineering mentorship batches. These are listed on our official Shop Page. Follow @tamimiq_ on Instagram for cohort announcements!"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-24 relative z-10">
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-24 left-10 w-72 h-72 bg-red-500/5 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-72 h-72 bg-amber-500/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="text-center mb-16 space-y-4">
        <span className="text-[11px] font-bold tracking-widest text-red-605 uppercase bg-red-50 px-3.5 py-1.5 rounded-full border border-red-100/60 inline-flex items-center gap-1.5 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
          <span>Get in Touch</span>
        </span>
        <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight text-gray-950">Let's Connect</h1>
        <p className="text-gray-500 max-w-xl mx-auto text-base sm:text-lg">Have a project idea, business proposal, or a general question about my courses? Drop a line and let's turn vision into reality.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Contact Info (col-span-5) */}
        <motion.div 
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bg-gradient-to-b from-white to-gray-50/20 border border-gray-100 p-8 rounded-[2.5rem] shadow-xl shadow-gray-100/40 space-y-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-400/5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none"></div>
            
            <h2 className="text-2xl font-black text-gray-950 font-display flex items-center gap-2.5 tracking-tight">
              <ShieldCheck className="w-6 h-6 text-red-650" />
              Direct Channels
            </h2>
            
            <div className="space-y-4">
              <a href="mailto:support@tamimiq.shop" className="flex items-center gap-4 group p-4 bg-white/90 hover:bg-white border border-gray-100/80 hover:border-red-200/80 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.01]">
                <div className="w-12 h-12 bg-red-50 text-red-650 rounded-xl flex items-center justify-center group-hover:bg-red-655 group-hover:text-white transition-all shadow-inner">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-0.5">Email Support</p>
                  <p className="text-sm sm:text-base font-black text-gray-950 font-mono">support@tamimiq.shop</p>
                </div>
              </a>
              
              <a href="https://wa.me/8801734595704" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 bg-white/90 hover:bg-white border border-gray-100/80 hover:border-emerald-200/80 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.01]">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-inner">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-0.5">WhatsApp Chat</p>
                  <p className="text-sm sm:text-base font-black text-gray-950 font-mono">01734595704</p>
                </div>
              </a>
              
              <a href="https://instagram.com/tamimiq_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 bg-white/90 hover:bg-white border border-gray-100/80 hover:border-rose-200/80 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.01]">
                <div className="w-12 h-12 bg-rose-50 text-rose-650 rounded-xl flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-red-650 group-hover:to-amber-500 group-hover:text-white transition-all shadow-inner">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-0.5">Instagram Profile</p>
                  <p className="text-sm sm:text-base font-black text-gray-950 font-mono">@tamimiq_</p>
                </div>
              </a>
            </div>
          </div>

          {/* Operational Details Card */}
          <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-[#120404] text-white p-8 rounded-[2.5rem] shadow-2xl shadow-red-950/20 space-y-6 border border-gray-800/85 relative overflow-hidden">
            <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-red-600/5 rounded-full blur-2xl pointer-events-none"></div>
            <div className="flex justify-between items-center sm:flex-nowrap gap-4">
              <h3 className="text-lg font-black font-display tracking-tight">Support Metrics</h3>
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full shrink-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[9px] uppercase font-black tracking-wider text-emerald-400 font-mono">Online</span>
              </div>
            </div>
            
            <div className="space-y-4 text-gray-300">
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 shrink-0">
                  <Clock className="w-4.5 h-4.5 text-red-400" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 font-mono">Operational Hours</p>
                  <p className="text-sm font-extrabold text-white mt-1">Daily: 09:00 AM - 11:00 PM</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">Bangladesh Standard Time (BST)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 shrink-0">
                  <MapPin className="w-4.5 h-4.5 text-amber-500" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 font-mono">HQ Coordinates</p>
                  <p className="text-sm font-extrabold text-white mt-1">Rajshahi, Bangladesh</p>
                </div>
              </div>

              <div className="flex gap-4 items-start pt-3 border-t border-white/15">
                <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 shrink-0">
                  <Zap className="w-4.5 h-4.5 text-emerald-400 animate-pulse" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 font-mono">Target Response</p>
                  <p className="text-sm font-extrabold text-[#fff] mt-1">Under 15 minutes</p>
                  <p className="text-[10px] text-emerald-400/90 font-mono">Via active WhatsApp helpline</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form OR Success Overlay (col-span-7) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/5"
              >
                <h2 className="text-2xl font-black text-gray-950 tracking-tight font-display mb-1">Send a Message</h2>
                <p className="text-xs text-gray-400 font-medium mb-8">Fill the secure pipeline. All form queries bypass standard queues.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Inquiry selector */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Select Inquiry Type
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {inquiries.map((item) => {
                        const active = selectedInquiry === item.value;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setSelectedInquiry(item.value)}
                            className={`p-4 rounded-2xl text-left border text-xs transition-all duration-300 relative overflow-hidden group ${
                              active 
                                ? 'bg-red-50/40 border-red-500/70 text-gray-950 shadow-sm' 
                                : 'bg-gray-50/50 border-gray-100/95 text-gray-500 hover:bg-white hover:border-gray-250'
                            }`}
                          >
                            <p className="font-extrabold text-sm mb-0.5">{item.label}</p>
                            <p className="text-[10px] text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                            {active && (
                              <div className="absolute right-3.5 top-3.5 w-2 h-2 rounded-full bg-red-600 shadow-sm animate-pulse"></div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-gray-50/50 border border-gray-100 focus:border-red-500 rounded-2xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-red-500/5 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Your Email</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-gray-50/50 border border-gray-100 focus:border-red-500 rounded-2xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-red-500/5 focus:bg-white transition-all text-gray-900 placeholder-gray-400"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Message Body</label>
                    <textarea 
                      required
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-gray-50/50 border border-gray-100 focus:border-red-500 rounded-2xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-red-500/5 focus:bg-white transition-all text-gray-900 placeholder-gray-400 resize-none"
                      placeholder="What details would you like to discuss with me?"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-red-600 to-red-500 font-bold text-white px-6 py-4 rounded-2xl flex items-center justify-center gap-2 hover:from-red-700 hover:to-red-600 transition-all hover:scale-[1.01] active:scale-[0.99] hover:shadow-xl hover:shadow-red-500/15 cursor-pointer"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="bg-white border border-gray-100 p-8 md:p-12 rounded-[2.5rem] shadow-xl text-center space-y-6"
              >
                <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-gray-950 font-display tracking-tight">Message Dispatched!</h2>
                  <p className="text-gray-500 text-sm max-w-sm mx-auto">
                    Hi {formData.name || 'there'}! Your secure message tag has reached my dashboard directly. I will respond to your email shortly.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl max-w-xs mx-auto border border-gray-100/80">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Inquiry Type</p>
                  <p className="text-sm font-black text-gray-800 mt-1">{selectedInquiry}</p>
                </div>

                <button 
                  type="button" 
                  onClick={() => setIsSubmitted(false)}
                  className="bg-gray-50 border border-gray-200 text-gray-700 px-8 py-3.5 rounded-xl font-bold hover:bg-gray-100 transition-all text-sm"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Beautiful Interactive FAQ Section */}
      <section className="bg-gray-50 border border-gray-100 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 space-y-3">
             <span className="flex items-center justify-center gap-1.5 text-red-650 text-xs font-bold font-mono tracking-widest uppercase">
               <HelpCircle className="w-4 h-4 text-red-500" />
               FAQ Support Desk
             </span>
             <h2 className="text-3xl md:text-5xl font-display font-black text-gray-950 tracking-tight">Frequently Asked Questions</h2>
             <p className="text-gray-500 max-w-lg mx-auto text-sm">Quick answers to common questions about Tamim's shop courses, manual payments, account activations, and mentorship programs.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-gray-100/80 hover:border-red-100 rounded-[1.75rem] transition-all duration-300 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 flex justify-between items-center gap-4 hover:bg-gray-50/40 transition-colors"
                  >
                    <span className="font-extrabold text-[#111] text-base sm:text-lg select-none leading-snug">{faq.q}</span>
                    <div className={`w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0 transition-transform duration-350 ${isOpen ? 'rotate-180 bg-red-600 text-white' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-1 sm:px-8 sm:pb-8 text-gray-600 text-sm leading-relaxed border-t border-gray-50">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
