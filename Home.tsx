import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Code, BrainCircuit, Rocket, Calendar, Sparkles, Trophy, Users, CheckCircle, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const tamimProfile = 'https://support.tamimiq.shop/profile.jpg';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = React.useState(0);

  const testimonials = [
    {
      name: "Sajid Hasan",
      role: "HSC Candidate & Web Developer",
      location: "Rajshahi",
      review: "আসলেই প্রিমিয়াম লেভেলের গাইডেন্স! তামিম ভাইয়ের কোডিং টেমপ্লেট এবং রিসোর্সগুলো আমার প্রথম ক্লায়েন্ট প্রজেক্ট মাত্র কয়েকদিনের মধ্যে লাইভ করতে দারুণ সাহায্য করেছে।",
      rating: 5,
      tag: "Verified Buyer",
      initials: "SH"
    },
    {
      name: "Mst. Farhana",
      role: "Science Division Student",
      location: "Dhaka",
      review: "নিউ গভর্নমেন্ট ডিগ্রি কলেজের তামিম ভাইয়ার ফিজিক্স ও আইসিটি রিডিং মেথড চমৎকার। জটিল জিনিসগুলো খুব সহজ আর ইন্টারেক্টিভভাবে শেখা যায় উনার এখানে!",
      rating: 5,
      tag: "Active Student",
      initials: "MF"
    },
    {
      name: "Rashedul Islam",
      role: "Automation Learner",
      location: "Dhaka",
      review: "তামিম ভাইয়া, পাইথন অটোমেশন কোর্সটা জলদি ডেভেলপ করেন! আপনার প্রফেশনাল শেখানোর স্টাইল সেরা, আমরা নতুন টেমপ্লেটের জন্য অধীর আগ্রহে অপেক্ষা করছি!",
      rating: 5,
      tag: "Feature Requested",
      initials: "RI"
    },
    {
      name: "Nafis Fuad",
      role: "Tech Enthusiast",
      location: "Chittagong",
      review: "Tamim's Shop থেকে নেওয়া এআই মাস্টারক্লাস ব্লকবাস্টার! কীভাবে এপিআই কানেক্ট করে এজেন্ট বানাতে হয় তার একদম সহজ ও রিয়েল-লাইফ উদাহরণ দেওয়া আছে উনার ডকসে।",
      rating: 5,
      tag: "Premium Learner",
      initials: "NF"
    },
    {
      name: "Imran Khan",
      role: "Full-stack Developer",
      location: "Sylhet",
      review: "কোর্সের ম্যাটেরিয়াল অসাধারণ! তবে ভাইয়া একটা মোবাইল অ্যাপ ডেভেলপ করলে খুব সুবিধা হতো যেন অফলাইনেও মোবাইল থেকে ভিডিওগুলো দেখে পড়ালেখা করা যায়।",
      rating: 5,
      tag: "App Proposed",
      initials: "IK"
    },
    {
      name: "Tanvir Rahman",
      role: "Self-taught Programmer",
      location: "Khulna",
      review: "সাপোর্ট সিস্টেম জাস্ট অসাধারণ। পেমেন্ট বা ডাউনলোড সংক্রান্ত যেকোনো সমস্যায় নক দিলে এত দ্রুত রেসপন্স পাওয়া যায় যা ভাবা যায় না। খুবই প্রফেশনাল!",
      rating: 5,
      tag: "Verified Student",
      initials: "TR"
    },
    {
      name: "Anika Bushra",
      role: "CSS Designer",
      location: "Rajshahi",
      review: "ওয়েবসাইটের সুন্দর উইজেটগুলোর ফ্যান আমি। ভাইয়া রিকোয়েস্ট রইলো নেক্সট আপডেটে মেম্বারদের জন্য একটা অটোমেটেড সার্টিফিকেট জেনারেটর পোর্টাল ডেভেলপ করার!",
      rating: 5,
      tag: "Idea Suggested",
      initials: "AB"
    },
    {
      name: "Zahid Ahmed",
      role: "NextJS Enthusiast",
      location: "Comilla",
      review: "দারুণ গাইডলাইন ও সোর্সকোড। তামিম ভাই, এডভান্সড নেক্সটজেএস ক্লাউড ও এআই শপ ইন্টিগ্রেশন নিয়ে যদি একটা কমপ্লিট প্র্যাক্টিক্যাল ডেমো অ্যাপল্যাব ডেভেলপ করতেন, খুবই ভালো হতো!",
      rating: 5,
      tag: "Work Requested",
      initials: "ZA"
    }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const projects = [
    { title: "AI Research & Solutions", desc: "Exploring deep learning architectures, building advanced automated AI agent systems, and crafting intelligent apps with modern large language models." },
    { title: "Interactive Engineering", desc: "Developing highly responsive, responsive full-stack applications utilising react, state-authoritative patterns, and beautiful animated elements." },
    { title: "Event Organizing", desc: "Leading tech conferences, hands-on workshops, hackathons, and community-driven knowledge sessions for future innovators." }
  ];

  const stats = [
    { value: "4.9★", label: "Store Rating" },
    { value: "10+", label: "Tech Events Run" },
    { value: "5K+", label: "Instructed Learners" },
    { value: "100%", label: "Satisfaction rate" }
  ];

  return (
    <div className="w-full relative overflow-hidden">
      {/* Decorative background lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-24 md:mt-16 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-red-50 to-amber-50 text-red-600 rounded-full text-xs font-semibold tracking-wide uppercase border border-red-100/60 shadow-sm shadow-red-500/5">
               <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
               <span>Welcome to my digital space</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-black tracking-tight text-gray-950 leading-[1.08] mb-4">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-600 to-amber-500">Tamim Iqbal</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Tech Enthusiast, AI Researcher, Entrepreneur, & Community Organizer. Empowering people by building high-performance tech products and educational materials.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/store/shop" className="bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-4 rounded-2xl font-bold hover:from-red-700 hover:to-red-600 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-red-500/20 flex items-center gap-2">
                Visit My Shop <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="bg-white border border-gray-200 text-gray-800 px-8 py-4 rounded-2xl font-bold hover:border-red-600 hover:text-red-600 transition-all shadow-sm flex items-center gap-2">
                Get in touch
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-gray-100 max-w-xl">
              {stats.map((st, i) => (
                <div key={i} className="text-left">
                  <div className="text-2xl font-black text-gray-950 tracking-tight">{st.value}</div>
                  <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{st.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
                   <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-5 flex justify-center md:justify-end relative"
          >
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-full md:max-w-md aspect-square">
              {/* Artistic Background Accents */}
              <div className="absolute inset-0 bg-red-600 rounded-[2.5rem] rotate-6 opacity-5"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-red-500 rounded-[2.5rem] -rotate-3 hover:rotate-0 transition-transform duration-500 blur-xl opacity-25"></div>

              <img 
                src={tamimProfile} 
                alt="Tamim Iqbal" 
                className="relative w-full h-full object-cover rounded-[2.5rem] shadow-2xl border-4 border-white z-10 animate-fade-in"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Academic Journey */}
      <section className="bg-white border-y border-gray-100 py-24 mb-24 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[11px] font-bold tracking-widest text-red-600 uppercase bg-red-50 px-3 py-1 rounded-full border border-red-100 inline-block font-mono">My Milestones</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-gray-950 tracking-tight">Academic Journey</h2>
            <p className="text-gray-500 max-w-md mx-auto text-sm">A chronological perspective of my academic roots and educational drive.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10 relative max-w-4xl mx-auto">
             {/* Center timeline connector bar */}
             <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-red-600/10 via-red-500/30 to-amber-500/10 hidden md:block"></div>
             
             {/* Timeline Item 1 */}
             <motion.div 
               initial={{ opacity: 0, y: 30, scale: 0.98 }}
               whileInView={{ opacity: 1, y: 0, scale: 1 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.5, ease: "easeOut" }}
               whileHover={{ y: -6, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
               className="bg-white border border-gray-100/80 p-8 rounded-[2rem] relative md:text-right shadow-sm group hover:border-red-200 transition-all duration-300"
             >
               {/* Marker dot */}
               <div className="md:absolute right-[-46px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-red-600 border-4 border-white shadow-md shadow-red-500/40 hidden md:block group-hover:scale-125 transition-transform"></div>
               <div className="text-red-600 font-extrabold tracking-widest text-xs uppercase mb-2 inline-flex items-center gap-1.5 justify-end">
                 <span>SSC - Passed 2025</span>
                 <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
               </div>
               <h3 className="text-2xl font-black text-gray-950 tracking-tight leading-tight mb-2">Rajshahi Collegiate School</h3>
               <p className="text-gray-500 text-xs leading-relaxed max-w-md ml-auto">
                 One of the most prestigious academic institutions in Bangladesh. Built a solid foundational knowledge in science, engineering, and analytical thinking with outstanding honors.
               </p>
             </motion.div>

             {/* Spacer for grid alignment */}
             <div className="hidden md:block"></div>
             <div className="hidden md:block"></div>

             {/* Timeline Item 2 */}
             <motion.div 
               initial={{ opacity: 0, y: 30, scale: 0.98 }}
               whileInView={{ opacity: 1, y: 0, scale: 1 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.5, ease: "easeOut" }}
               whileHover={{ y: -6, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
               className="bg-white border border-gray-100/80 p-8 rounded-[2rem] relative shadow-sm group hover:border-red-200 transition-all duration-300"
             >
               {/* Marker dot */}
               <div className="md:absolute left-[-46px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-red-600 border-4 border-white shadow-md shadow-red-500/40 hidden md:block group-hover:scale-125 transition-transform"></div>
               <div className="text-red-600 font-extrabold tracking-widest text-xs uppercase mb-2 inline-flex items-center gap-1.5">
                 <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                 <span>HSC - Class of 2027</span>
               </div>
               <h3 className="text-2xl font-black text-gray-950 tracking-tight leading-tight mb-2">New Government Degree College</h3>
               <p className="text-gray-500 text-xs leading-relaxed max-w-md">
                 Pursuing higher secondary science with active focus on advanced mathematics, computing principles, and physics, while coordinating campus tech activities.
               </p>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Roles / Identities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
           {[
             { icon: <Code className="w-7 h-7"/>, title: "Tech Enthusiast", desc: "Passionate about modern developer stacks and tech tools." },
             { icon: <BrainCircuit className="w-7 h-7"/>, title: "AI Researcher", desc: "Developing custom generative models and automated agent pipelines." },
             { icon: <Rocket className="w-7 h-7"/>, title: "Entrepreneur", desc: "Crafting online curriculum, courses, and helpful digital merchandise." },
             { icon: <Calendar className="w-7 h-7"/>, title: "Organizer", desc: "Leading tech meetups, hardware workshops, and youth networks." },
           ].map((role, idx) => (
             <div key={idx} className="bg-white border border-gray-100 p-6 md:p-8 rounded-[2rem] text-center hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300 hover:border-red-100/55 group">
               <div className="w-14 h-14 mx-auto bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm group-hover:bg-gradient-to-tr group-hover:from-red-600 group-hover:to-rose-500 group-hover:text-white duration-350">
                 {role.icon}
               </div>
               <h4 className="font-extrabold text-gray-950 text-base mb-1">{role.title}</h4>
               <p className="text-gray-400 text-[11.5px] leading-relaxed px-1 font-medium">{role.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Client Testimonials Slider */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50/60 border-y border-gray-100 relative overflow-hidden z-10" id="testimonials-section">
        {/* Subtle decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-3">
            <span className="text-[11px] font-bold tracking-widest text-red-650 uppercase bg-red-50 px-3.5 py-1 rounded-full border border-red-100 inline-block font-mono">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-gray-950 tracking-tight">
              What Our Clients Say
            </h2>
            <p className="text-gray-500 max-w-md mx-auto text-sm">
              Discover real experiences from students and buyers across Bangladesh who chose our premium resources.
            </p>
          </div>

          {/* Testimonial slider track wrapper */}
          <div className="relative max-w-3xl mx-auto px-1">
            {/* Quote decoration */}
            <div className="absolute -top-6 -left-4 text-red-100/95 select-none pointer-events-none hidden sm:block opacity-25">
              <Quote className="w-16 h-16 text-gray-200" />
            </div>

            {/* Main Interactive Carousel container */}
            <div className="overflow-hidden bg-gradient-to-br from-white via-[#fffbfb] to-[#fffbf9] border border-red-100/35 rounded-[2.5rem] p-8 sm:p-10 shadow-2xl shadow-red-500/[0.02] relative">
              <div className="relative min-h-[220px] sm:min-h-[160px]">
                <AnimatePresence mode="popLayout">
                  {testimonials.map((test, index) => {
                    if (index !== currentTestimonial) return null;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 120, scale: 0.98 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -120, scale: 0.98 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col justify-between w-full"
                      >
                        {/* Rating stars & tag */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                          <div className="flex items-center gap-1.5 bg-amber-500/[0.04] border border-amber-500/10 px-3 py-1 rounded-full shadow-inner">
                            {[...Array(test.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 drop-shadow-[0_1px_2px_rgba(245,158,11,0.25)]" />
                            ))}
                            <span className="text-[11px] font-black font-mono text-amber-600/90 ml-0.5">5.0</span>
                          </div>
                          <span className="text-[10px] font-black tracking-widest text-red-650 bg-red-50/80 px-3.5 py-1.5 rounded-full uppercase border border-red-100/50 shadow-sm font-mono">
                            {test.tag}
                          </span>
                        </div>

                        {/* Actual Review text */}
                        <p className="text-gray-950 text-sm sm:text-base md:text-lg lg:text-xl font-black leading-relaxed mb-6 flex-grow tracking-tight italic">
                          "{test.review}"
                        </p>

                        {/* User Info with avatar initials */}
                        <div className="flex items-center gap-4 border-t border-gray-100/80 pt-5">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-red-650 to-rose-500 text-white flex items-center justify-center font-black text-sm tracking-wider shadow-lg shadow-red-500/15 shrink-0">
                            {test.initials}
                          </div>
                          <div>
                            <h4 className="font-extrabold text-gray-950 text-sm tracking-tight leading-none mb-1.5">
                              {test.name}
                            </h4>
                            <p className="text-[11px] text-gray-400 font-bold">
                              {test.role} • <span className="text-red-650 font-extrabold">{test.location}</span>
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Slider Navigation and visual pagination bar */}
            <div className="flex items-center justify-between mt-6 px-4">
              {/* Pagination Dots/Lines */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === currentTestimonial ? "w-6 bg-red-600" : "w-1.5 bg-gray-200 hover:bg-gray-350"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Slider Controller buttons */}
              <div className="flex gap-2.5">
                <button
                  onClick={() =>
                    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                  }
                  className="w-9 h-9 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-red-500 hover:text-red-500 transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
                  }
                  className="w-9 h-9 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-gray-600 hover:border-red-500 hover:text-red-500 transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Course Platform Spotlight (Replaces unappealing Core Focus Areas) */}
      <section className="py-20 mb-12 relative overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-red-950 rounded-[3rem] p-8 md:p-16 relative overflow-hidden border border-gray-800 shadow-2xl">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-bold tracking-wider uppercase border border-red-500/20">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Tamim's Academy & Shop</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight leading-tight">
                  Unlock Premium Guides & Professional Development Courses
                </h2>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
                  Take your programming and AI workflow skills to the next tier. Access premium templates, tested blueprints, hands-on tutorials, and resources built directly to streamline your learning curve.
                </p>
                
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link 
                    to="/store/shop" 
                    className="bg-gradient-to-r from-red-650 to-red-500 text-white px-8 py-4 rounded-2xl font-bold hover:from-red-700 hover:to-red-600 transition-all hover:scale-[1.02] shadow-lg shadow-red-500/10 flex items-center gap-2 text-sm"
                  >
                    Explore Shop Products <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid gap-4">
                {[
                  { title: "Blueprint Coding Templates", count: "Fully verified", desc: "Instant downloadable projects, clean configuration files, and state code." },
                  { title: "Generative AI Systems", count: "High-tier", desc: "Comprehensive step-by-step masterclasses using modern LLMs & SDKs." },
                  { title: "1-on-1 Dedicated Guidance", count: "Limited batches", desc: "Exclusive mentorship cohorts with high satisfaction and response rates." }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white/[0.03] backdrop-blur-md border border-gray-800 rounded-2xl p-6 hover:bg-white/[0.05] hover:border-red-500/30 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-white font-extrabold text-sm">{item.title}</h4>
                      <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest px-2.5 py-0.5 bg-red-500/10 rounded-full">{item.count}</span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
