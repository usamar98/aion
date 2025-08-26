'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AboutUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const socialLinks = [
    {
      name: "X",
      icon: "𝕏",
      href: "https://x.com/Aionsecurity",
      color: "from-blue-400 to-blue-600"
    },
    {
      name: "Telegram",
      icon: "📱",
      href: "https://t.me/aionaieth",
      color: "from-cyan-400 to-cyan-600"
    },
    {
      name: "GitBook",
      icon: "📚",
      href: "#",
      color: "from-green-400 to-green-600"
    },
    {
      name: "Launch dApp",
      icon: "🚀",
      href: "#",
      color: "from-purple-400 to-purple-600"
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#000000' }} ref={ref}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            ABOUT US
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Aion AI is a security-first blockchain project built to protect the future of decentralized finance.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto mb-20">
          {/* Mission Statement */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              Our mission is to create a world where Web3 users can explore, trade, and interact without compromising safety or privacy.
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              We are a collective of smart contract engineers, AI researchers, and Web3 security specialists driven by a singular goal: to build the missing security layer of Web3.
            </p>
          </motion.div>

          {/* Story Section */}
          <motion.div
            className="bg-gray-900/20 border border-gray-700/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{
              borderColor: "rgb(75, 85, 99)",
              backgroundColor: "rgba(75, 85, 99, 0.1)"
            }}
          >
            <div className="text-center mb-8">
              <motion.div
                className="text-6xl mb-6"
                animate={{
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              >
                🛡️
              </motion.div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Why We Built Aion AI</h3>
            </div>
            
            <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
              <p>
                We watched too many users lose funds to sophisticated drainer contracts, stealth rug pulls, and social engineering scams. At the same time, we recognized that even the most experienced users were being tracked, copied, and profiled through transparent wallet histories.
              </p>
              <p>
                That's why Aion AI was built — to shift users from reactive defense to proactive protection.
              </p>
              <p>
                With real-time scanning tools, AI-powered auditing, and a stealth-mode privacy wallet (coming soon), Aion AI empowers individuals and institutions to stay one step ahead of threats.
              </p>
            </div>
          </motion.div>

          {/* Core Promise */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-400/30 rounded-2xl p-8 md:p-12 mb-12"
              whileHover={{
                borderColor: "rgba(59, 130, 246, 0.5)",
                backgroundColor: "rgba(59, 130, 246, 0.08)"
              }}
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                We don't just monitor threats. We neutralize them before they happen.
              </h3>
              <p className="text-lg text-gray-300">
                Join us in building the future of safe, sovereign Web3 access.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-xl font-semibold text-gray-300 mb-8">Connect With Us</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                className="bg-gray-900/30 border border-gray-700/50 rounded-xl px-6 py-3 backdrop-blur-sm hover:border-gray-500/50 transition-all duration-300 flex items-center gap-3 text-gray-300 hover:text-white"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                whileHover={{
                  y: -3,
                  boxShadow: "0 10px 30px rgba(59, 130, 246, 0.2)",
                  borderColor: "rgba(156, 163, 175, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-xl">{link.icon}</span>
                <span className="font-medium">{link.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{
              duration: 8,
              repeat: Infinity
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.2, 0.4]
            }}
            transition={{
              duration: 10,
              repeat: Infinity
            }}
          />
        </div>
      </div>
    </section>
  )
}