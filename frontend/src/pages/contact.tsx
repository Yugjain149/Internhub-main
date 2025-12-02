import React, { useState } from 'react';
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Users } from "lucide-react";

// Type definitions for UI components
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "ghost";
  isLoading?: boolean;
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  leftIcon?: React.ReactNode;
  className?: string;
}

// Inline UI Components
const Button = ({ children, className = "", variant = "default", isLoading = false, ...props }: ButtonProps) => {
  const baseClasses = "px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";
  const variantClasses = variant === "ghost" 
    ? "bg-transparent border border-purple-400 text-purple-300 hover:bg-purple-400 hover:text-white" 
    : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl";
  
  return (
    <button className={`${baseClasses} ${variantClasses} ${className}`} disabled={isLoading} {...props}>
      {isLoading ? 'Sending...' : children}
    </button>
  );
};

const Card = ({ children, className = "", ...props }: CardProps) => (
  <div className={`bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 hover:bg-white/15 transition-all duration-300 ${className}`} {...props}>
    {children}
  </div>
);

const CardContent = ({ children, className = "", ...props }: CardContentProps) => (
  <div className={`p-6 ${className}`} {...props}>
    {children}
  </div>
);

const Input = ({ label, leftIcon, className = "", ...props }: InputProps) => (
  <div className="space-y-2">
    {label && <label className="block text-sm font-medium text-slate-300">{label}</label>}
    <div className="relative">
      {leftIcon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
          {leftIcon}
        </div>
      )}
      <input 
        className={`w-full ${leftIcon ? 'pl-10' : 'pl-3'} pr-3 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm ${className}`} 
        {...props} 
      />
    </div>
  </div>
);

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Reset form and show success message
    setFormData({ firstName: '', lastName: '', email: '', mobile: '', subject: '', message: '' });
    setIsSubmitting(false);
    alert('Message sent successfully!');
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 text-white pt-20">
      {/* Hero Section - Similar to About Page */}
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
            className="absolute top-1/2 left-1/3 w-48 h-48 bg-green-400 rounded-full blur-2xl"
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
              Get in{" "}
              <span className="bg-gradient-to-r from-yellow-200 via-orange-200 to-pink-200 bg-clip-text text-transparent animate-pulse">
                Touch
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-primary-100 mb-8 max-w-4xl mx-auto leading-relaxed font-medium"
            >
              Have questions? We'd love to hear from you. Send us a message and we'll respond within <span className="font-bold text-yellow-200">24 hours</span>
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg hover:scale-105 transition-transform">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs text-primary-100">Email Us</div>
                    <div className="text-sm font-bold">24/7 Support</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg hover:scale-105 transition-transform">
                <div className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs text-primary-100">Call Us</div>
                    <div className="text-sm font-bold">Mon-Fri 9-6</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg hover:scale-105 transition-transform">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs text-primary-100">Visit Us</div>
                    <div className="text-sm font-bold">Mumbai Office</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/30 shadow-lg hover:scale-105 transition-transform">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <div className="text-left">
                    <div className="text-xs text-primary-100">Response Time</div>
                    <div className="text-sm font-bold">&lt; 24 Hours</div>
                  </div>
                </div>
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

      {/* Main Content */}
      <section className="py-20 px-4 text-white relative bg-slate-900/50">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.01 }}
              >
                <Card className="border-2 border-white/10 hover:border-white/20 shadow-2xl">
                  <CardContent className="p-8">
                    <div className="mb-8">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                      >
                        <span className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-purple-400/50 shadow-lg">
                          ✉️ Send Message
                        </span>
                      </motion.div>
                      
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                        Send us a Message
                      </h2>
                      <p className="text-slate-300 text-lg">
                        Fill out the form below and our team will get back to you within <span className="font-bold text-green-400">24 hours</span>.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="First Name"
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="John"
                          required
                          leftIcon={<Users size={20} />}
                        />
                        <Input
                          label="Last Name"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Doe"
                          required
                          leftIcon={<Users size={20} />}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          required
                          leftIcon={<Mail size={20} />}
                        />
                        <Input
                          label="Mobile Number"
                          name="mobile"
                          type="tel"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          required
                          leftIcon={<Phone size={20} />}
                        />
                      </div>

                      <Input
                        label="Subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="What's this about?"
                        required
                        leftIcon={<MessageCircle size={20} />}
                      />

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-300">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={6}
                          className="w-full px-3 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm resize-none"
                          placeholder="Tell us more about your inquiry..."
                          required
                        />
                      </div>

                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          type="submit"
                          isLoading={isSubmitting}
                          className="w-full md:w-auto px-10 py-4 flex items-center justify-center gap-2 text-lg shadow-2xl"
                        >
                          <Send size={22} />
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                      </motion.div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="border-2 border-white/10 hover:border-white/20 shadow-2xl">
                  <CardContent className="p-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="inline-block mb-4"
                    >
                      <span className="bg-gradient-to-r from-green-500 to-teal-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-green-400/50 shadow-lg">
                        📍 Info
                      </span>
                    </motion.div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                      Contact Information
                    </h3>

                    <div className="space-y-5">
                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
                      >
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50"
                        >
                          <MapPin className="text-white" size={26} />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white text-lg mb-1 group-hover:text-purple-300 transition-colors">Address</h4>
                          <p className="text-slate-300 leading-relaxed">
                            123 Business Street<br />
                            Mumbai, Maharashtra 400001<br />
                            India 🇮🇳
                          </p>
                        </div>
                      </motion.div>

                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
                      >
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/50"
                        >
                          <Phone className="text-white" size={26} />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white text-lg mb-1 group-hover:text-green-300 transition-colors">Phone</h4>
                          <p className="text-slate-300 font-mono text-lg">📞 +91 98765 43210</p>
                          <p className="text-xs text-green-400 mt-1">Available Mon-Fri 9-6</p>
                        </div>
                      </motion.div>

                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
                      >
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/50"
                        >
                          <Mail className="text-white" size={26} />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white text-lg mb-1 group-hover:text-orange-300 transition-colors">Email</h4>
                          <p className="text-slate-300 break-all">✉️ contact@internhub.com</p>
                          <p className="text-xs text-orange-400 mt-1">Reply within 24 hours</p>
                        </div>
                      </motion.div>

                      <motion.div 
                        whileHover={{ x: 5 }}
                        className="flex items-start space-x-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
                      >
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50"
                        >
                          <Clock className="text-white" size={26} />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="font-bold text-white text-lg mb-1 group-hover:text-blue-300 transition-colors">Business Hours</h4>
                          <div className="text-slate-300 text-sm space-y-1">
                            <div className="flex justify-between">
                              <span>Monday - Friday:</span>
                              <span className="font-semibold text-white">9:00 AM - 6:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Saturday:</span>
                              <span className="font-semibold text-white">10:00 AM - 4:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Sunday:</span>
                              <span className="font-semibold text-red-400">Closed</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Social Media */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="border-2 border-white/10 hover:border-white/20 shadow-2xl">
                  <CardContent className="p-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="inline-block mb-4"
                    >
                      <span className="bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-pink-400/50 shadow-lg">
                        🌐 Social
                      </span>
                    </motion.div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                      Follow Us
                    </h3>
                    
                    <p className="text-slate-300 mb-6 text-sm">
                      Stay connected on social media for updates and opportunities
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        href="#"
                        className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                      >
                        <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs opacity-80">Follow on</div>
                          <div className="font-bold text-sm">Twitter</div>
                        </div>
                      </motion.a>
                      
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.95 }}
                        href="#"
                        className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                      >
                        <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 3.667h-3.533v7.98H9.101z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs opacity-80">Like on</div>
                          <div className="font-bold text-sm">Facebook</div>
                        </div>
                      </motion.a>
                      
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        href="#"
                        className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-700 to-blue-800 rounded-xl text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                      >
                        <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs opacity-80">Connect on</div>
                          <div className="font-bold text-sm">LinkedIn</div>
                        </div>
                      </motion.a>
                      
                      <motion.a
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.95 }}
                        href="#"
                        className="flex items-center gap-3 p-4 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl text-white hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
                      >
                        <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                        </svg>
                        <div className="text-left">
                          <div className="text-xs opacity-80">Follow on</div>
                          <div className="font-bold text-sm">Instagram</div>
                        </div>
                      </motion.a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Map Section */}
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-white/10 shadow-2xl overflow-hidden">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-block mb-4"
                  >
                    <span className="bg-gradient-to-r from-blue-500 to-teal-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-blue-400/50 shadow-lg">
                      🗺️ Location
                    </span>
                  </motion.div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 bg-gradient-to-r from-white via-blue-200 to-teal-200 bg-clip-text text-transparent">
                    Find Us Here
                  </h2>
                  <p className="text-slate-300 text-lg">
                    Visit our office for a face-to-face consultation and career guidance
                  </p>
                </div>

                {/* Map Placeholder with enhanced design */}
                <div className="relative h-96 bg-gradient-to-br from-gray-800 via-gray-900 to-slate-900 rounded-2xl overflow-hidden border-2 border-white/10">
                  {/* Animated background grid */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="border border-purple-500"
                          animate={{ opacity: [0.1, 0.3, 0.1] }}
                          transition={{ duration: 3, delay: i * 0.05, repeat: Infinity }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Center content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        animate={{ 
                          y: [0, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <MapPin className="w-20 h-20 text-purple-400 mx-auto mb-4 drop-shadow-2xl" />
                      </motion.div>
                      <p className="text-white text-2xl font-bold mb-2">Our Office Location</p>
                      <p className="text-slate-300 text-lg mb-4">Mumbai, Maharashtra</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                      >
                        Open in Google Maps
                      </motion.button>
                    </div>
                  </div>
                  
                  {/* Corner decorations */}
                  <div className="absolute top-4 left-4 w-16 h-16 border-l-4 border-t-4 border-purple-500 rounded-tl-2xl"></div>
                  <div className="absolute bottom-4 right-4 w-16 h-16 border-r-4 border-b-4 border-blue-500 rounded-br-2xl"></div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* FAQ Section */}
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block mb-6"
              >
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full text-sm font-bold border-2 border-yellow-400/50 shadow-lg">
                  ❓ FAQ
                </span>
              </motion.div>
              
              <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-yellow-200 to-orange-200 bg-clip-text text-transparent">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                Quick answers to questions you may have. Can't find what you're looking for? Contact us!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  question: "How quickly do you respond to inquiries?",
                  answer: "We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call us directly.",
                  icon: "⚡",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  question: "Do you offer consultation services?",
                  answer: "Yes, we offer both online and in-person consultation services. Schedule a meeting through our contact form or by calling us.",
                  icon: "💼",
                  color: "from-purple-500 to-pink-500"
                },
                {
                  question: "What are your support hours?",
                  answer: "Our support team is available Monday through Friday from 9:00 AM to 6:00 PM IST. Weekend support is available for emergency cases.",
                  icon: "🕐",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  question: "Can I visit your office?",
                  answer: "Absolutely! We welcome office visits. Please schedule an appointment in advance to ensure someone is available to meet with you.",
                  icon: "🏢",
                  color: "from-orange-500 to-red-500"
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                >
                  <Card className="h-full border-2 border-white/10 hover:border-white/30 shadow-xl">
                    <CardContent className="p-6">
                      <div className={`inline-block px-4 py-2 bg-gradient-to-r ${faq.color} rounded-full mb-4 shadow-lg`}>
                        <span className="text-2xl">{faq.icon}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-300 group-hover:to-blue-300">
                        {faq.question}
                      </h3>
                      
                      <p className="text-slate-300 leading-relaxed">
                        {faq.answer}
                      </p>
                      
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                        className={`h-1 bg-gradient-to-r ${faq.color} rounded-full mt-4`}
                      />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default ContactPage;
