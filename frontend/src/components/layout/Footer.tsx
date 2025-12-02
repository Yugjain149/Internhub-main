import React from 'react';
import { motion } from 'framer-motion';

// AI Neural Network SVG Component
const NeuralNetworkSVG = () => (
  <svg className="w-full h-16 sm:h-20 md:h-24 opacity-30" viewBox="0 0 800 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
        <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
      </linearGradient>
    </defs>
    
    {/* Connecting Lines */}
    <motion.path
      d="M 50 50 Q 150 20, 250 50 T 450 50 T 650 50 T 750 50"
      stroke="url(#gradient1)"
      strokeWidth="2"
      fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
    />
    
    {/* Neural Nodes */}
    {[50, 150, 250, 350, 450, 550, 650, 750].map((x, i) => (
      <motion.circle
        key={i}
        cx={x}
        cy={50}
        r="4"
        fill="url(#gradient1)"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.5, 1] }}
        transition={{
          duration: 1.5,
          delay: i * 0.2,
          repeat: Infinity,
          repeatDelay: 2
        }}
      />
    ))}
  </svg>
);

// AI Brain Icon SVG
const AIBrainIcon = () => (
  <svg className="w-6 h-6 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <motion.path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
      fill="url(#brainGradient)"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
    <motion.circle
      cx="8"
      cy="10"
      r="1.5"
      fill="#3b82f6"
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    <motion.circle
      cx="16"
      cy="10"
      r="1.5"
      fill="#8b5cf6"
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
    />
    <motion.path
      d="M12 14c-2 0-3.5 1-4 2h8c-.5-1-2-2-4-2z"
      fill="#ec4899"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    <defs>
      <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="50%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
  </svg>
);

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const linkHoverVariants = {
    hover: {
      x: 5,
      color: '#ffffff',
      transition: { duration: 0.2 }
    }
  };

  const badgeVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 200
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
      transition: { duration: 0.3 }
    }
  };

  return (
    <footer className="relative w-full bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-gray-300 border-t border-cyan-500/20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Neural Network Animation */}
      <div className="absolute top-0 left-0 w-full">
        <NeuralNetworkSVG />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-8 sm:mb-12">
          {/* About Section */}
          <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
            <motion.div
              className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <AIBrainIcon />
              <motion.h3
                className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                InternHub AI
              </motion.h3>
            </motion.div>
            <motion.p
              className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-4 sm:mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Your AI-powered platform for discovering perfect internship opportunities. 
              Connect with top companies and accelerate your career with intelligent matching.
            </motion.p>
            <div className="flex gap-2 sm:gap-3">
              {/* Social Media Icons with Hover Animation */}
              {[
                { 
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  ), 
                  bg: 'from-blue-600 to-blue-700', 
                  label: 'Facebook',
                  href: 'https://facebook.com'
                },
                { 
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                    </svg>
                  ), 
                  bg: 'from-sky-500 to-blue-600', 
                  label: 'Twitter',
                  href: 'https://twitter.com'
                },
                { 
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                    </svg>
                  ), 
                  bg: 'from-pink-600 to-rose-600', 
                  label: 'Instagram',
                  href: 'https://instagram.com'
                },
                { 
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  ), 
                  bg: 'from-green-600 to-emerald-700', 
                  label: 'Contact',
                  href: '/contact'
                }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  className={`w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br ${social.bg} rounded-full flex items-center justify-center shadow-lg text-white`}
                  whileHover={{
                    scale: 1.15,
                    rotate: 5,
                    boxShadow: "0 10px 25px rgba(59, 130, 246, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <motion.h3
              className="text-white text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center gap-2"
              whileHover={{ x: 5 }}
            >
              <motion.span
                className="w-1 h-5 sm:h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"
                animate={{ scaleY: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Quick Links
            </motion.h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: 'Browse Jobs', href: '/jobs' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Sign In', href: '/login' },
                { label: 'Sign Up', href: '/signup' }
              ].map((link, i) => (
                <motion.li key={i} variants={linkHoverVariants} whileHover="hover">
                  <motion.a
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text inline-flex items-center gap-2 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <motion.span
                      className="w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-4 transition-all duration-300"
                    />
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* For Employers */}
          <motion.div variants={itemVariants}>
            <motion.h3
              className="text-white text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center gap-2"
              whileHover={{ x: 5 }}
            >
              <motion.span
                className="w-1 h-5 sm:h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"
                animate={{ scaleY: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              For Employers
            </motion.h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: 'Post a Job', href: '/employer/jobs/create' },
                { label: 'Manage Applicants', href: '/employer/applicants' },
                { label: 'Employer Dashboard', href: '/employer/dashboard' },
                { label: 'Success Stories', href: '/about' },
                { label: 'Partner With Us', href: '/contact' }
              ].map((link, i) => (
                <motion.li key={i} variants={linkHoverVariants} whileHover="hover">
                  <motion.a
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 hover:bg-clip-text inline-flex items-center gap-2 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <motion.span
                      className="w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-4 transition-all duration-300"
                    />
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* For Candidates */}
          <motion.div variants={itemVariants}>
            <motion.h3
              className="text-white text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center gap-2"
              whileHover={{ x: 5 }}
            >
              <motion.span
                className="w-1 h-5 sm:h-6 bg-gradient-to-b from-pink-500 to-rose-500 rounded-full"
                animate={{ scaleY: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
              For Candidates
            </motion.h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: 'Resume Builder', href: '/candidate/resume' },
                { label: 'My Applications', href: '/candidate/applied' },
                { label: 'My Profile', href: '/candidate/profile' },
                { label: 'Messages', href: '/chat' },
                { label: 'Help Center', href: '/contact' }
              ].map((link, i) => (
                <motion.li key={i} variants={linkHoverVariants} whileHover="hover">
                  <motion.a
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-pink-400 hover:to-rose-400 hover:bg-clip-text inline-flex items-center gap-2 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <motion.span
                      className="w-0 h-0.5 bg-gradient-to-r from-pink-500 to-rose-500 group-hover:w-4 transition-all duration-300"
                    />
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* AI Feature Badges */}
        <motion.div
          className="border-t border-cyan-500/20 pt-6 sm:pt-8 mb-6 sm:mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4">
            {[
              { icon: '⚡', text: 'AI-Powered Matching', gradient: 'from-blue-600 via-blue-500 to-cyan-500' },
              { icon: '🎯', text: 'Smart Recommendations', gradient: 'from-purple-600 via-purple-500 to-pink-500' },
              { icon: '🚀', text: 'Instant Applications', gradient: 'from-pink-600 via-rose-500 to-orange-500' },
              { icon: '🔒', text: 'Secure & Private', gradient: 'from-green-600 via-emerald-500 to-teal-500' }
            ].map((badge, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r ${badge.gradient} px-3 py-2 sm:px-4 sm:py-2.5 rounded-full shadow-lg backdrop-blur-sm`}
                variants={badgeVariants}
                initial="initial"
                whileInView="animate"
                whileHover="hover"
                viewport={{ once: true }}
                custom={i}
              >
                <motion.span
                  className="text-sm sm:text-base"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                >
                  {badge.icon}
                </motion.span>
                <motion.span
                  className="font-semibold text-white text-xs sm:text-sm whitespace-nowrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  {badge.text}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-cyan-500/20 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.p
            className="text-xs sm:text-sm text-gray-400 text-center md:text-left"
            animate={{
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            © {new Date().getFullYear()} <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text font-semibold">InternHub AI</span>. 
            <span className="hidden sm:inline">All rights reserved. Powered by Advanced AI Technology ✨</span>
            <span className="inline sm:hidden">All rights reserved. ✨</span>
          </motion.p>
          <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm justify-center">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((text, i) => (
              <motion.a
                key={i}
                href="#"
                className="text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {text}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Floating AI Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
              animate={{
                y: [-20, -60, -20],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </motion.div>
    </footer>
  );
};
export default Footer;