import { motion } from "framer-motion";
import { CheckCircle, Smartphone, FileText, Users, Building } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Link } from 'react-router-dom';

// Inline UI Components
const Card = ({ children, className = "", ...props }: any) => (
  <div className={`bg-white rounded-lg shadow-md border ${className}`} {...props}>
    {children}
  </div>
);

const CardContent = ({ children, className = "", ...props }: any) => (
  <div className={`p-4 ${className}`} {...props}>
    {children}
  </div>
);

// Counting Animation Component
const CountingNumber = ({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      let startTime: number | null = null;
      const startValue = 0;

      const animate = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentCount = Math.floor(easeOutQuart * (end - startValue) + startValue);
        
        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-3xl sm:text-4xl font-bold mb-2">
      {count.toLocaleString()}{suffix}
    </div>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 text-white pt-16 sm:pt-20">
   
      
      {/* Hero Section - Enhanced like About Page */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-12 sm:py-16 md:py-20 shadow-2xl relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              y: [0, 50, 0],
              x: [0, 30, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/2 left-1/3 w-48 h-48 bg-white rounded-full blur-2xl"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
           
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-white drop-shadow-2xl px-2"
            >
              Find Your Dream{" "}
              <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-blue-200 bg-clip-text text-transparent animate-pulse">
                Internship

              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-primary-100 mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed font-medium px-4"
            >
              Connect with top companies, unlock career opportunities, and kickstart your professional journey with AI-powered matching and personalized recommendations
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8 px-4"
            >
              <Link to="/signup" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white text-purple-600 px-6 sm:px-8 md:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-2xl hover:shadow-white/30 transition-all duration-300"
                >
                  🎯 Get Started Free
                </motion.button>
              </Link>
              <Link to="/jobs" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white/20 backdrop-blur-sm border-2 border-white text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-300 shadow-lg"
                >
                  💼 Browse Jobs
                </motion.button>
              </Link>
            </motion.div>
       
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
              fill="rgb(15 23 42)" 
              fillOpacity="1"
            />
          </svg>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 text-white relative bg-slate-900/50">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-20 left-20 w-48 h-48 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute bottom-20 right-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl"
          />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 sm:mb-6"
            >
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-blue-400/50 shadow-lg">
                Our Impact
              </span>
            </motion.div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent px-4">
              Trusted by Thousands
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto px-4">
              Join our growing community of successful professionals and top companies worldwide
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 text-center">
            {[
              { end: 10000, suffix: "+", label: "Active Jobs", sublabel: "Always Growing", icon: "💼", color: "from-blue-500 to-cyan-500" },
              { end: 50000, suffix: "+", label: "Students Registered", sublabel: "And Counting", icon: "👥", color: "from-purple-500 to-pink-500" },
              { end: 2500, suffix: "+", label: "Companies", sublabel: "Top Brands", icon: "🏢", color: "from-green-500 to-emerald-500" },
              { end: 95, suffix: "%", label: "Success Rate", sublabel: "Proven Results", icon: "⭐", color: "from-yellow-500 to-orange-500" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.08, y: -8 }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border-2 border-white/20 hover:border-white/40 hover:bg-white/15 transition-all duration-300 shadow-2xl">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                    className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-4"
                  >
                    {stat.icon}
                  </motion.div>
                  
                  <motion.div 
                    className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  >
                    <CountingNumber end={stat.end} suffix={stat.suffix} />
                  </motion.div>
                  
                  <div className="text-white font-bold text-sm sm:text-base md:text-lg mb-1">
                    {stat.label}
                  </div>
                  
                  <div className={`text-xs sm:text-sm font-medium bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.sublabel}
                  </div>
                  
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    className={`h-1.5 bg-gradient-to-r ${stat.color} rounded-full mt-4`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 md:py-20 px-4 text-center text-white relative overflow-hidden bg-gradient-to-b from-slate-900/50 to-purple-900/30">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 180, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-10 left-10 w-48 h-48 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.4, 1],
              rotate: [0, -180, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              y: [0, 50, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/2 left-1/3 w-32 h-32 bg-pink-500 rounded-full blur-2xl"
          />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 sm:mb-6"
            >
              <span className="bg-gradient-to-r from-green-500 to-blue-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-green-400/50 shadow-lg">
                Simple Process
              </span>
            </motion.div>
            
            <motion.h2 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent px-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              How It Works?
            </motion.h2>
            <motion.p 
              className="text-sm sm:text-base lg:text-lg text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Simple steps to connect talent with opportunity and accelerate your career growth
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group"
            >
              <Card className="bg-white/10 backdrop-blur-sm border-2 border-purple-400/30 hover:border-purple-400/60 hover:bg-white/15 transition-all duration-300 shadow-2xl h-full">
                <CardContent className="p-4 sm:p-6 md:p-8">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-lg shadow-purple-500/50"
                  >
                    <Users className="text-white" size={28} />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-white">👨‍💼 For Job Seekers</h3>
                  <ul className="space-y-3 sm:space-y-4 text-slate-200 text-left">
                    <li className="flex items-start gap-2 sm:gap-3 group-hover:translate-x-2 transition-transform">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-1 sm:mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm sm:text-base">Search for Jobs</div>
                        <div className="text-xs sm:text-sm text-slate-300">Easily browse thousands of job listings with smart filters</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3 group-hover:translate-x-2 transition-transform">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-1 sm:mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm sm:text-base">Apply with Ease</div>
                        <div className="text-xs sm:text-sm text-slate-300">Submit applications in just a few clicks with your profile</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3 group-hover:translate-x-2 transition-transform">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-1 sm:mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm sm:text-base">Get Hired</div>
                        <div className="text-xs sm:text-sm text-slate-300">Start your dream career with top companies</div>
                      </div>
                    </li>
                  </ul>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-6"
                  />
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group"
            >
              <Card className="bg-white/10 backdrop-blur-sm border-2 border-blue-400/30 hover:border-blue-400/60 hover:bg-white/15 transition-all duration-300 shadow-2xl h-full">
                <CardContent className="p-4 sm:p-6 md:p-8">
                  <motion.div 
                    whileHover={{ rotate: -360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-lg shadow-blue-500/50"
                  >
                    <Building className="text-white" size={28} />
                  </motion.div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-white">🏢 For Employers</h3>
                  <ul className="space-y-3 sm:space-y-4 text-slate-200 text-left">
                    <li className="flex items-start gap-2 sm:gap-3 group-hover:translate-x-2 transition-transform">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-1 sm:mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm sm:text-base">Create Account</div>
                        <div className="text-xs sm:text-sm text-slate-300">Quick sign-up process to start posting jobs instantly</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3 group-hover:translate-x-2 transition-transform">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-1 sm:mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm sm:text-base">Post Jobs Easily</div>
                        <div className="text-xs sm:text-sm text-slate-300">Simple form to add job details and requirements</div>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 sm:gap-3 group-hover:translate-x-2 transition-transform">
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0 mt-1 sm:mt-0.5" />
                      <div>
                        <div className="font-semibold text-white text-sm sm:text-base">Review Applications</div>
                        <div className="text-xs sm:text-sm text-slate-300">Effortlessly track and manage all applicants</div>
                      </div>
                    </li>
                  </ul>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-6"
                  />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-12 sm:py-16 md:py-20 px-4 text-center relative overflow-hidden bg-slate-900/50">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              y: [0, -30, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-20 left-20 w-48 h-48 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              y: [0, 30, 0],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute bottom-20 right-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl"
          />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 sm:mb-6"
            >
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-yellow-400/50 shadow-lg">
                Why Choose Us
              </span>
            </motion.div>
            
            <motion.h2 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent px-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Key Benefits
            </motion.h2>
            <motion.p 
              className="text-sm sm:text-base lg:text-lg text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Experience the advantages of our comprehensive AI-powered platform
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
            {[
              { icon: FileText, title: "No Fees", emoji: "", color: "from-green-500 to-emerald-500" },
              { icon: FileText, title: "Simple Job Posting", emoji: "", color: "from-purple-500 to-pink-500" },
              { icon: CheckCircle, title: "Trusted Platform", emoji: "", color: "from-blue-500 to-cyan-500" },
              { icon: Smartphone, title: "Mobile Friendly", emoji: "", color: "from-yellow-500 to-orange-500" }
            ].map((benefit, index) => (
              <motion.div 
                key={benefit.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 hover:border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 hover:bg-white/15 transition-all duration-300 shadow-xl h-full flex flex-col items-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                    className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-4"
                  >
                    {benefit.emoji}
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-r ${benefit.color} rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4 group-hover:shadow-2xl group-hover:shadow-${benefit.color}/50 transition-all duration-300`}
                  >
                    <benefit.icon size={24} className="text-white sm:w-7 sm:h-7 md:w-9 md:h-9" />
                  </motion.div>
                  
                  <p className="font-bold text-xs sm:text-sm md:text-base lg:text-lg text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-300 group-hover:to-blue-300 transition-all text-center">
                    {benefit.title}
                  </p>
                  
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                    className={`h-1 bg-gradient-to-r ${benefit.color} rounded-full mt-4`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 md:py-20 px-4 text-center relative overflow-hidden bg-gradient-to-b from-slate-900/50 to-purple-900/30">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 180, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-10 left-10 w-48 h-48 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.4, 1],
              rotate: [0, -180, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              y: [0, 50, 0],
              x: [0, 30, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/2 left-1/3 w-32 h-32 bg-pink-500 rounded-full blur-2xl"
          />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 sm:mb-6"
            >
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold border-2 border-pink-400/50 shadow-lg">
                Success Stories
              </span>
            </motion.div>
            
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent px-4"
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              What Our Users Say
            </motion.h2>
            
            <motion.p
              className="text-sm sm:text-base lg:text-lg text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover how we've helped thousands of students and professionals find their perfect career opportunities
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.15 }
              }
            }}
          >
          {[
            {
              name: "Priya Sharma",
              role: "Software Developer",
              company: "TechCorp India",
              image: "https://images.unsplash.com/photo-1494790108755-2616b612c0c2?w=150&h=150&fit=crop&crop=face",
              rating: 5,
              testimonial: "NexusJobs helped me land my dream internship at a top tech company. The platform is incredibly user-friendly and the opportunities are genuine. Within 2 weeks, I had multiple interviews lined up!"
            },
            {
              name: "Rahul Patel",
              role: "Marketing Intern",
              company: "Digital Dynamics",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
              rating: 5,
              testimonial: "As a recruiter, I've found exceptional talent through NexusJobs. The quality of candidates is outstanding, and the application process is streamlined. It's become our go-to platform for hiring interns."
            },
            {
              name: "Anisha Gupta",
              role: "Data Science Intern",
              company: "Analytics Pro",
              image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
              rating: 5,
              testimonial: "The personalized job recommendations and skill-based matching on NexusJobs are phenomenal. I found an internship that perfectly aligned with my career goals and learning objectives."
            }
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              className="group relative h-full"
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 50 },
                visible: { 
                  opacity: 1, 
                  scale: 1, 
                  y: 0,
                  transition: { type: "spring", stiffness: 100, damping: 15 }
                }
              }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <Card className="relative bg-white/10 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-2xl hover:bg-white/15 rounded-3xl overflow-hidden transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-white/10 group-hover:via-purple-900/20 group-hover:to-blue-900/20 h-full flex flex-col">
                {/* Gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl p-[2px]">
                  <div className="w-full h-full bg-slate-900 rounded-3xl"></div>
                </div>
                
                <CardContent className="relative p-4 sm:p-6 md:p-8 flex-1 flex flex-col justify-between">
                  {/* User Avatar */}
                  <div className="relative mb-4 sm:mb-6">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full overflow-hidden shadow-lg ring-4 ring-white/20 group-hover:ring-purple-400/50 transition-all duration-300">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${testimonial.name}&background=6366f1&color=fff&size=150`;
                        }}
                      />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-medium whitespace-nowrap">
                      {testimonial.role}
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex justify-center mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <motion.span
                        key={starIndex}
                        className="text-yellow-400 text-lg sm:text-xl"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.1 * starIndex, type: "spring" }}
                      >
                        ★
                      </motion.span>
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <div className="flex-1 flex flex-col justify-center">
                    <blockquote className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 relative">
                      <span className="text-purple-400 text-2xl sm:text-3xl md:text-4xl absolute -top-1 sm:-top-2 -left-1 sm:-left-2 opacity-50">"</span>
                      <p className="italic px-2 sm:px-4">{testimonial.testimonial}</p>
                      <span className="text-purple-400 text-2xl sm:text-3xl md:text-4xl absolute -bottom-4 sm:-bottom-6 -right-1 sm:-right-2 opacity-50">"</span>
                    </blockquote>
                  </div>

                  {/* User Info */}
                  <div className="border-t border-white/20 pt-3 sm:pt-4 mt-auto">
                    <h4 className="font-bold text-white text-sm sm:text-base md:text-lg">{testimonial.name}</h4>
                    <p className="text-purple-300 text-xs sm:text-sm font-medium">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

          {/* Call to action */}
          <motion.div
            className="mt-8 sm:mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-sm sm:text-base lg:text-lg text-slate-300 mb-4 sm:mb-6 font-medium px-4">Join thousands of satisfied users today!</p>
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
              >
                🚀 Get Started Now
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 text-center relative overflow-hidden bg-slate-900/50">
        {/* Animated Background decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.4, 1],
              x: [0, -50, 0],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              y: [0, -30, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/3 right-1/4 w-48 h-48 bg-pink-500 rounded-full blur-3xl"
          />
        </div>
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 sm:mb-6"
            >
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold border-2 border-pink-400/50 shadow-lg">
                Ready to Begin?
              </span>
            </motion.div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight px-4">
              Start Your Success{" "}
              <span className="block mt-2 bg-gradient-to-r from-yellow-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
                Story Today
              </span>
            </h2>
            
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-slate-200 mb-6 sm:mb-8 md:mb-10 leading-relaxed max-w-3xl mx-auto px-4">
              Join <span className="font-bold text-purple-300">50,000+ professionals</span> who transformed their careers with InternHub. 
              Your dream opportunity awaits with our <span className="font-semibold text-yellow-300">AI-powered platform</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 justify-center mb-8 sm:mb-10 md:mb-12 px-4">
              <Link to="/signup" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300"
                >
                   Get Started Free
                </motion.button>
              </Link>
              <Link to="/about" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white/20 backdrop-blur-sm border-2 border-purple-400 text-purple-300 hover:bg-purple-400 hover:text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-xl shadow-lg transition-all duration-300"
                >
                  📚 Learn More
                </motion.button>
              </Link>
            </div>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🤖</div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">AI-Powered Matching</h3>
                <p className="text-xs sm:text-sm text-slate-300">Smart algorithms find your perfect fit instantly</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">⚡</div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">Instant Applications</h3>
                <p className="text-xs sm:text-sm text-slate-300">Apply to multiple jobs in just one click</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🎓</div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">24/7 Career Guidance</h3>
                <p className="text-xs sm:text-sm text-slate-300">AI assistant for personalized career advice</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}