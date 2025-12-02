import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Users, TrendingUp, CheckCircle, Lightbulb } from "lucide-react";

// Inline UI Components
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "ghost";
}

const Button = ({ children, className = "", variant = "default", ...props }: ButtonProps) => {
  const baseClasses = "px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105";
  const variantClasses = variant === "ghost" 
    ? "bg-transparent hover:bg-gray-100" 
    : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl";
  
  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  );
};

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = "", ...props }: CardProps) => (
  <div className={`bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 ${className}`} {...props}>
    {children}
  </div>
);

const CardContent = ({ children, className = "", ...props }: CardProps) => (
  <div className={`p-6 ${className}`} {...props}>
    {children}
  </div>
);

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 text-white pt-20">
      {/* Hero Section - Similar to JobListPage */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-20 shadow-2xl relative overflow-hidden">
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
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl"
            >
              Empowering Your{" "}
              <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-blue-200 bg-clip-text text-transparent animate-pulse">
                Career Journey
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-primary-100 mb-8 max-w-4xl mx-auto leading-relaxed font-medium"
            >
              Connecting talent with opportunity, building bridges to success, and transforming the way students discover their dream careers in the digital age
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg">
                <div className="text-3xl font-bold">50K+</div>
                <div className="text-sm text-primary-100">Students</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg">
                <div className="text-3xl font-bold">10K+</div>
                <div className="text-sm text-primary-100">Active Jobs</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg">
                <div className="text-3xl font-bold">2.5K+</div>
                <div className="text-sm text-primary-100">Companies</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg">
                <div className="text-3xl font-bold">95%</div>
                <div className="text-sm text-primary-100">Success Rate</div>
              </div>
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

      {/* Intro Section */}
      <section className="py-20 px-4 text-white relative bg-slate-900/50">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-purple-400/50 shadow-lg">
                 Our Story
              </span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Who We Are
            </h2>
            
            <div className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl hover:bg-white/10 transition-all duration-300">
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-4xl mx-auto">
                Welcome to <span className="font-bold text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text">InternHub</span>, 
                the premier AI-powered platform where students and professionals discover their dream internships and career opportunities. 
                We're more than just a job board – we're your <span className="font-semibold text-yellow-300">intelligent partner in career success</span>, 
                dedicated to creating meaningful connections between talented individuals and forward-thinking companies through cutting-edge technology and personalized matching.
              </p>
              
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 p-6 rounded-2xl border border-purple-400/30"
                >
                  <div className="text-3xl mb-2">🎯</div>
                  <div className="font-bold text-white mb-2">Smart Matching</div>
                  <div className="text-sm text-slate-300">AI-powered job recommendations</div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-6 rounded-2xl border border-blue-400/30"
                >
                  <div className="text-3xl mb-2">🤖</div>
                  <div className="font-bold text-white mb-2">AI Assistant</div>
                  <div className="text-sm text-slate-300">24/7 career guidance</div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 p-6 rounded-2xl border border-pink-400/30"
                >
                  <div className="text-3xl mb-2">📝</div>
                  <div className="font-bold text-white mb-2">Resume Builder</div>
                  <div className="text-sm text-slate-300">Professional templates</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 text-white relative bg-gradient-to-b from-slate-900/50 to-purple-900/30">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Mission & Vision
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Driving innovation in career development and empowering the next generation
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="h-full border-2 border-purple-400/30 shadow-2xl">
                <CardContent className="flex flex-col h-full">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/50"
                  >
                    <Target className="text-white" size={40} />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                    🎯 Our Mission
                  </h2>
                  <p className="text-slate-200 text-lg leading-relaxed flex-grow mb-6">
                    To revolutionize the way students and job seekers connect with opportunities by providing 
                    an <span className="font-bold text-purple-300">AI-powered, intuitive platform</span> that simplifies the job search process while 
                    ensuring quality matches between candidates and employers through intelligent algorithms and personalized recommendations.
                  </p>
                  <div className="space-y-3 bg-white/5 p-5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Empower career growth with AI guidance</span>
                    </div>
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Simplify job applications & tracking</span>
                    </div>
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Foster meaningful connections</span>
                    </div>
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Build professional skills & confidence</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="h-full border-2 border-blue-400/30 shadow-2xl">
                <CardContent className="flex flex-col h-full">
                  <motion.div 
                    whileHover={{ rotate: -360 }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/50"
                  >
                    <Eye className="text-white" size={40} />
                  </motion.div>
                  <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                    🔮 Our Vision
                  </h2>
                  <p className="text-slate-200 text-lg leading-relaxed flex-grow mb-6">
                    To become the <span className="font-bold text-blue-300">global leader in AI-powered career development</span>, creating a world where every individual 
                    has access to opportunities that align with their passion, skills, and aspirations, 
                    ultimately building stronger, more diverse, and innovative workforces worldwide.
                  </p>
                  <div className="space-y-3 bg-white/5 p-5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-blue-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Global reach & impact across borders</span>
                    </div>
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-blue-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Inclusive opportunities for all</span>
                    </div>
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-blue-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Innovation in recruitment technology</span>
                    </div>
                    <div className="flex items-center gap-3 group hover:translate-x-2 transition-transform">
                      <CheckCircle size={20} className="text-blue-400 flex-shrink-0" />
                      <span className="text-slate-200 font-medium">Sustainable career ecosystems</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 text-white relative bg-slate-900/50">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-yellow-400/50 shadow-lg">
                 What Drives Us
              </span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Our Core Values
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              The principles that guide everything we do and define who we are as a company
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                icon: Lightbulb, 
                title: "Innovation", 
                description: "Constantly evolving with cutting-edge AI and technology",
                color: "from-yellow-500 to-orange-500"
              },
              { 
                icon: Heart, 
                title: "Trust", 
                description: "Building authentic relationships through transparency",
                color: "from-pink-500 to-red-500"
              },
              { 
                icon: Award, 
                title: "Quality", 
                description: "Ensuring excellence in every interaction",
                color: "from-purple-500 to-blue-500"
              },
              { 
                icon: Users, 
                title: "User Focus", 
                description: "Putting our users' success at the center",
                color: "from-blue-500 to-cyan-500"
              },
              { 
                icon: TrendingUp, 
                title: "Growth", 
                description: "Fostering continuous learning and development",
                color: "from-green-500 to-emerald-500"
              },
              { 
                icon: CheckCircle, 
                title: "Simplicity", 
                description: "Making complex processes simple and accessible",
                color: "from-indigo-500 to-purple-500"
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className="text-center h-full border-2 border-white/10 hover:border-white/30 shadow-xl">
                  <CardContent className="p-6">
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className={`w-20 h-20 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:shadow-2xl group-hover:shadow-${value.color}/50 transition-all duration-300`}
                    >
                      <value.icon className="text-white" size={36} />
                    </motion.div>
                    
                    
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-300 group-hover:to-blue-300 transition-all">
                      {value.title}
                    </h3>
                    
                    <p className="text-slate-300 leading-relaxed text-sm">
                      {value.description}
                    </p>
                    
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                      className={`h-1 bg-gradient-to-r ${value.color} rounded-full mt-4 mx-auto`}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 text-white relative bg-gradient-to-b from-purple-900/30 to-slate-900/50">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-6"
            >
              <span className="bg-gradient-to-r from-green-500 to-blue-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-green-400/50 shadow-lg">
                Real Impact
              </span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-green-200 to-blue-200 bg-clip-text text-transparent">
              Our Impact in Numbers
            </h2>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Real numbers that showcase our commitment to connecting talent with opportunity
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                number: "500+", 
                label: "Students Registered", 
                sublabel: "Growing Daily",
                icon: "👥",
                color: "from-blue-500 to-cyan-500"
              },
              { 
                number: "10,000+", 
                label: "Active Jobs", 
                sublabel: "Always Fresh",
                icon: "💼",
                color: "from-purple-500 to-pink-500"
              },
              { 
                number: "2500+", 
                label: "Partner Companies", 
                sublabel: "Top Brands",
                icon: "🏢",
                color: "from-green-500 to-emerald-500"
              },
              { 
                number: "95%", 
                label: "Success Rate", 
                sublabel: "Proven Results",
                icon: "⭐",
                color: "from-yellow-500 to-orange-500"
              }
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
                <Card className="border-2 border-white/10 hover:border-white/30 shadow-2xl">
                  <CardContent className="text-center p-8">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1
                      }}
                      className="text-5xl mb-4"
                    >
                      {stat.icon}
                    </motion.div>
                    
                    <motion.div 
                      className={`text-5xl md:text-6xl font-bold mb-3 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      {stat.number}
                    </motion.div>
                    
                    <div className="text-white font-bold text-lg mb-1">
                      {stat.label}
                    </div>
                    
                    <div className={`text-sm font-medium bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.sublabel}
                    </div>
                    
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                      className={`h-1.5 bg-gradient-to-r ${stat.color} rounded-full mt-4`}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {/* Additional Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-3xl p-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-1">4.8/5</div>
                <div className="text-sm text-slate-300">User Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-1">24/7</div>
                <div className="text-sm text-slate-300">AI Support</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400 mb-1">150+</div>
                <div className="text-sm text-slate-300">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400 mb-1">500K+</div>
                <div className="text-sm text-slate-300">Applications</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-4 text-center relative overflow-hidden bg-slate-900/50">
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
              className="inline-block mb-6"
            >
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-full text-sm font-bold border-2 border-pink-400/50 shadow-lg">
                 Join the Movement
              </span>
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight">
              Ready to Start Your{" "}
              <span className="block mt-2 bg-gradient-to-r from-yellow-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
                Career Journey?
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed max-w-3xl mx-auto">
              Join <span className="font-bold text-purple-300">50,000+ successful professionals</span> who found their dream opportunities through InternHub. 
              Your perfect career match is just a click away with our AI-powered platform.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center mb-12">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="text-lg px-8 py-4 shadow-2xl">
                  🎯 Start Your Job Search
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="ghost" className="text-lg px-8 py-4 border-2 border-purple-400 text-purple-300 hover:bg-purple-400 hover:text-white shadow-lg">
                  📚 Learn More
                </Button>
              </motion.div>
            </div>
            
            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="text-4xl mb-3">🤖</div>
                <h3 className="text-lg font-bold text-white mb-2">AI-Powered Matching</h3>
                <p className="text-sm text-slate-300">Smart algorithms find your perfect fit</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="text-lg font-bold text-white mb-2">Instant Applications</h3>
                <p className="text-sm text-slate-300">Apply to jobs in just one click</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all"
              >
                <div className="text-4xl mb-3">🎓</div>
                <h3 className="text-lg font-bold text-white mb-2">Career Guidance</h3>
                <p className="text-sm text-slate-300">24/7 AI assistant for career advice</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
