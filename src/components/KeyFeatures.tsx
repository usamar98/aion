'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function KeyFeatures() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: "🧠",
      title: "AI Smart Contract Auditor",
      description: "Performs deep static and behavioral analysis on any token or contract address.",
      details: [
        "Identifies common threats: reentrancy, hidden drainers, honeypots, logic flaws, proxy vulnerabilities.",
        "Labels team wallets and bundle wallets based on allocation behavior and contract history.",
        "Delivers clear, readable security scores and risk summaries — no technical background needed.",
        "Includes real-time alerts for sell activity by identified insider wallets."
      ]
    },
    {
      icon: "🧪",
      title: "Phishing Link Scanner",
      description: "Scans any website or dApp link for malicious JavaScript, proxy traps, spoofed interfaces, and hidden redirect behavior.",
      details: [
        "Instantly warns users of phishing attempts or fake wallet connect prompts.",
        "Can be used inside the Aion dashboard, browser extension, or bot interface."
      ]
    },
    {
      icon: "🔔",
      title: "Insider Wallet Monitoring",
      description: "Detects and monitors wallets holding large token allocations tied to the deployer or distribution.",
      details: [
        "Tracks sell-offs, dumps, or suspicious movement in real-time.",
        "Sends notifications for pre-configured tokens, bundles, or team wallets directly to the user."
      ]
    },
    {
      icon: "🔐",
      title: "Aion Privacy Wallet Suite",
      description: "Advanced privacy features to keep your on-chain activity completely anonymous.",
      details: [
        "Stealth Addressing: Each incoming transaction uses a fresh stealth address, unlinkable from your main wallet.",
        "Relayer Network: Signed transactions are broadcasted via third parties, obscuring the sender's wallet origin.",
        "Shielded Balances: Private mode hides your balances and transaction history from public explorers."
      ]
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden" ref={ref} style={{ backgroundColor: '#000000' }}>
      {/* Background with decorative elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black" />
        {/* Subtle gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900/20 to-black" />
        
        {/* Decorative background elements */}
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
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            KEY FEATURES
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Aion AI is a modular security and privacy infrastructure designed to evolve with the threats of Web3. Each feature addresses a specific layer of the user's journey — from entry-point protection to private execution.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-gray-900/30 border border-gray-700/50 rounded-2xl p-6 md:p-8 backdrop-blur-sm"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                borderColor: "rgb(75, 85, 99)",
                backgroundColor: "rgba(75, 85, 99, 0.1)"
              }}
            >
              {/* Feature Header */}
              <div className="flex items-center gap-4 mb-6">
                <motion.div 
                  className="text-4xl"
                  animate={{
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                >
                  {feature.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {index + 1}. {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Feature Details */}
              <div className="space-y-3">
                {feature.details.map((detail, detailIndex) => (
                  <motion.p 
                    key={detailIndex}
                    className="text-gray-400 text-sm leading-relaxed pl-4 border-l-2 border-gray-600/50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: (index * 0.1) + (detailIndex * 0.1) }}
                  >
                    {detail}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
