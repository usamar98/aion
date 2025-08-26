'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ProblemSolution() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-20 relative overflow-hidden" ref={ref} style={{ backgroundColor: '#000000' }}>
      {/* Background with decorative elements - starting from left */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black" />
        {/* Subtle gradient overlay for better text readability - starting from left */}
        <div className="absolute inset-0 bg-gradient-to-bl from-black via-gray-900/20 to-black" />
        
        {/* Decorative background elements - positioned from left */}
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
          className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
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
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Problems Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ⚠️ Problems
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            The decentralized world brings freedom but also unprecedented risk. Web3 users today face threats that are fast, deceptive, and often invisible until it&apos;s too late:
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Problem Card 1 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ 
              borderColor: "rgb(239, 68, 68)",
              backgroundColor: "rgba(239, 68, 68, 0.05)"
            }}
          >
            {/* Card Content Container */}
            <div className="relative">
              {/* Heading - Always Visible */}
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-red-400 transition-colors duration-300">
                🔒 Malicious Smart Contracts:
              </h3>
              
              {/* Details - Hidden by default, revealed on hover with swipe animation */}
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Hidden exploits like reentrancy attacks, drainers, honeypots, and proxy traps drain unsuspecting users in seconds.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Problem Card 2 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ 
              borderColor: "rgb(239, 68, 68)",
              backgroundColor: "rgba(239, 68, 68, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-red-400 transition-colors duration-300">
                🚫 Phishing Links:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Fake dApps, Telegram bots, and mirror websites mimic legitimate platforms to steal wallet access or trick users into blind approvals.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Problem Card 3 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ 
              borderColor: "rgb(239, 68, 68)",
              backgroundColor: "rgba(239, 68, 68, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-red-400 transition-colors duration-300">
                🔎 Wallet Surveillance:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Every wallet interaction is publicly visible, making your portfolio, trading strategies, and net worth easy to track and exploit.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Problem Card 4 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ 
              borderColor: "rgb(239, 68, 68)",
              backgroundColor: "rgba(239, 68, 68, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-red-400 transition-colors duration-300">
                🧨 Team/Bundle Wallet Dumps:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Developers often allocate tokens to internal wallets which dump unexpectedly, tanking price and confidence.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Problems Punchline */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Despite these realities, most users rely on hope instead of protection. Tools are reactive showing damage after it&apos;s done.
          </p>
          <p className="text-2xl font-bold text-white mt-4">
            DeFi needs a security layer that acts before things go wrong.
          </p>
        </motion.div>

        {/* Solutions Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Solution
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Aion AI introduces a unified platform that proactively protects Web3 users through layered, intelligent defense.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Solution Card 1 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            whileHover={{ 
              borderColor: "rgb(34, 197, 94)",
              backgroundColor: "rgba(34, 197, 94, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-green-400 transition-colors duration-300">
                🧪 Phishing Link Scanner:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Analyze dApp URLs for malicious behavior, dangerous code, or phishing redirects. Stop scams before you connect.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Solution Card 2 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            whileHover={{ 
              borderColor: "rgb(34, 197, 94)",
              backgroundColor: "rgba(34, 197, 94, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-green-400 transition-colors duration-300">
                🧠 AI Smart Contract Auditor:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Instantly scan any token or contract. Detect drainer functions, backdoors, proxy risks, and team wallets. Know the risk before you sign.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Solution Card 3 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            whileHover={{ 
              borderColor: "rgb(34, 197, 94)",
              backgroundColor: "rgba(34, 197, 94, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-green-400 transition-colors duration-300">
                🔔 Insider Wallet Alerts:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Get notified when labeled team or bundle wallets start selling, dumping, or moving large token volumes.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Solution Card 4 */}
          <motion.div 
            className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm group cursor-pointer transition-all duration-500 overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            whileHover={{ 
              borderColor: "rgb(34, 197, 94)",
              backgroundColor: "rgba(34, 197, 94, 0.05)"
            }}
          >
            <div className="relative">
              <h3 className="text-xl font-bold text-gray-400 mb-4 group-hover:text-green-400 transition-colors duration-300">
                🔐 Stealth Wallet Infrastructure:
              </h3>
              
              <div 
                className="text-gray-300 leading-relaxed transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out"
              >
                <p>
                  Hide wallet identities through one-time stealth addresses. Relayer Broadcasting: Mask transaction origin through relayers no trace back to your real wallet. Shielded Balance View: Keep your assets and history completely invisible to public explorers.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Solutions Punchline */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            With Aion AI, you&apos;re not reacting to threats you&apos;re ahead of them.
          </h3>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Our integrated Security + Privacy stack ensures every step in your Web3 journey from dApp connection to asset management is protected by design.
          </p>
        </motion.div>
      </div>
    </section>
  )
}