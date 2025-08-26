'use client'
// import { motion } from 'framer-motion'
// import { useInView } from 'framer-motion'
// import { useRef, useState, useEffect, useCallback } from 'react'
// import * as THREE from 'three'
import { useRef } from 'react'

export default function Process() {
  const ref = useRef(null)
  // const isInView = useInView(ref, { once: true, margin: "-100px" })
  // const mountRef = useRef<HTMLDivElement>(null)
  // const sceneRef = useRef<THREE.Scene | null>(null)
  // const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  // const frameRef = useRef<number | undefined>(undefined)
  // const [scanningIndex, setScanningIndex] = useState(0)
  // const [shieldPulse, setShieldPulse] = useState(0)
  // const [watchRotation, setWatchRotation] = useState(0)
  // const [traceProgress, setTraceProgress] = useState(0)
  // const [botTyping, setBotTyping] = useState(false)
  // const [watchScanProgress, setWatchScanProgress] = useState(0)
  // const [traceNodes, setTraceNodes] = useState(0)
  // const [isVisible, setIsVisible] = useState(false)
  
  // Memoized animation intervals to prevent recreation
  // const intervalRefs = useRef<{
  //   scanning?: NodeJS.Timeout,
  //   shield?: NodeJS.Timeout,
  //   watch?: NodeJS.Timeout,
  //   trace?: NodeJS.Timeout
  // }>({})

  // Use Intersection Observer for better performance
  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       setIsVisible(entry.isIntersecting)
  //     },
  //     { threshold: 0.1, rootMargin: '100px' } // Increased margin for better performance
  //   )

  //   if (ref.current) {
  //     observer.observe(ref.current)
  //   }

  //   return () => observer.disconnect()
  // }, [])

  // Clear all intervals when component unmounts or becomes invisible
  // const clearAllIntervals = useCallback(() => {
  //   Object.values(intervalRefs.current).forEach(interval => {
  //     if (interval) clearInterval(interval)
  //   })
  //   intervalRefs.current = {}
  // }, [])

  // Enhanced Aion Bot scanning animation - optimized
  // useEffect(() => {
  //   clearInterval(intervalRefs.current.scanning)
    
  //   if (!isVisible) return
    
  //   intervalRefs.current.scanning = setInterval(() => {
  //     setBotTyping(true)
  //     setTimeout(() => {
  //       setScanningIndex(prev => (prev + 1) % 4)
  //       setBotTyping(false)
  //     }, 600) // Reduced from 800ms
  //   }, 3000) // Increased from 2000ms
    
  //   return () => clearInterval(intervalRefs.current.scanning)
  // }, [isVisible])

  // Aion Shield pulse animation - optimized
  // useEffect(() => {
  //   clearInterval(intervalRefs.current.shield)
    
  //   if (!isVisible) return
    
  //   intervalRefs.current.shield = setInterval(() => {
  //     setShieldPulse(prev => (prev + 1) % 3)
  //     setShieldPulse(prev => (prev + 1) % 3)
  //   }, 3000) // Increased from 2000ms
    
  //   return () => clearInterval(intervalRefs.current.shield)
  // }, [isVisible])

  // Enhanced Aion Watch animation - optimized
  // useEffect(() => {
  //   clearInterval(intervalRefs.current.watch)
    
  //   if (!isVisible) return
    
  //   intervalRefs.current.watch = setInterval(() => {
  //     setWatchRotation(prev => prev + 90)
  //     setWatchScanProgress(prev => (prev + 25) % 100)
  //   }, 3000) // Increased from 2000ms
    
  //   return () => clearInterval(intervalRefs.current.watch)
  // }, [isVisible])

  // Enhanced Aion Trace animation - optimized
  // useEffect(() => {
  //   clearInterval(intervalRefs.current.trace)
    
  //   if (!isVisible) return
    
  //   intervalRefs.current.trace = setInterval(() => {
  //     setTraceProgress(prev => (prev + 1) % 100)
  //     setTraceNodes(prev => (prev + 1) % 8)
  //   }, 2000) // Increased from 1500ms
    
  //   return () => clearInterval(intervalRefs.current.trace)
  // }, [isVisible])

  // Enhanced Aion Lab animation - optimized
  // useEffect(() => {
  //   if (!isVisible) return
    
  //   const interval = setInterval(() => {
  //     // Simulate lab activity
  //   }, 4000) // Increased from 3000ms
    
  //   return () => clearInterval(interval)
  // }, [isVisible])

  // Cleanup on unmount
  // useEffect(() => {
  //   return () => {
  //     clearAllIntervals()
  //   }
  // }, [clearAllIntervals])

  // const features = [
  //   {
  //     icon: "🧠",
  //     title: "Aion Bot",
  //     description: "Your Telegram-native assistant for scanning links, contracts, and wallets in real time.",
  //     details: "Run /scan, /wallet, or /contract from any chat. Lightweight, fast, and always watching.",
  //     animationType: "scanning"
  //   },
  //   {
  //     icon: "🛡️",
  //     title: "Phishing Link Scanner",
  //     description: "Scans URLs in real-time using CharBERT model, A character-level AI model trained to catch phishing, drainer sites and impersonations even when obfuscated by typos or Unicode tricks.",
  //     details: "Whether it's a sniper bot, presale, or dApp URL — Shield has your back.",
  //     animationType: "shield"
  //   },
  //   {
  //     icon: "👁️",
  //     title: "Phishing wallets detection",
  //     description: "Know your wallet's risk in seconds with no connection needed. Aion AI reveals scam token exposure, risky approvals, and past interactions with malicious contracts to help you avoid wallet-draining traps.",
  //     details: "Stay safe without ever connecting your wallet.",
  //     animationType: "watch"
  //   },
  //   {
  //     icon: "🧭",
  //     title: "Trace Stolen funds",
  //     description: "Trace stolen funds and map post-hack movements. Using AI-powered transaction graph analysis, Aion Trace follows stolen assets across bridges, DEXs and wallets exposing laundering patterns in real time.",
  //     details: "A full post-hack visualization engine for audits, reports, and recovery.",
  //     animationType: "trace"
  //   },
  //   {
  //     icon: "🧪",
  //     title: "Aion Lab",
  //     description: "A secure, all-in-one dApp where you can run deep scans, monitor wallets and manage bot access.",
  //     details: "Built for power users, analysts and DAO teams who need full control.",
  //     animationType: "lab"
  //   }
  // ]

  // const renderFeatureAnimation = (feature: any, index: number) => {
  //   switch (feature.animationType) {
  //     case 'scanning':
  //       return (
  //         <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-600/50 rounded-xl p-6 h-40 backdrop-blur-md relative overflow-hidden">
  //           {/* Animated background grid */}
  //           <div className="absolute inset-0 opacity-10">
  //             <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
  //               {Array.from({ length: 48 }).map((_, i) => (
  //                 <motion.div
  //                   key={i}
  //                   className="border border-blue-400/20"
  //                   animate={{
  //                     opacity: [0.1, 0.3, 0.1],
  //                     borderColor: ["rgba(59, 130, 246, 0.1)", "rgba(59, 130, 246, 0.3)", "rgba(59, 130, 246, 0.1)"]
  //                   }}
  //                   transition={{
  //                     duration: 2,
  //                     repeat: Infinity,
  //                     delay: i * 0.1
  //                   }}
  //                 />
  //               ))}
  //             </div>
  //           </div>
          
  //           <div className="relative z-10">
  //             <div className="flex items-center gap-2 mb-3">
  //               <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
  //               <div className="text-xs text-gray-400 font-mono">Telegram Bot Active</div>
  //             </div>
            
  //             <div className="space-y-2">
  //               {['/scan 0x1234...', '/wallet analysis', '/contract check', '/analyze risk'].map((command, i) => (
  //                 <motion.div
  //                   key={i}
  //                   className={`text-sm font-mono transition-all duration-500 p-2 rounded-lg border ${
  //                     i === scanningIndex 
  //                       ? 'text-blue-300 bg-blue-500/20 border-blue-400/50 shadow-lg shadow-blue-500/20' 
  //                       : 'text-gray-500 border-transparent'
  //                   }`}
  //                   animate={{
  //                     scale: i === scanningIndex ? [1, 1.02, 1] : 1,
  //                     boxShadow: i === scanningIndex 
  //                       ? ["0 0 0 rgba(59, 130, 246, 0)", "0 0 20px rgba(59, 130, 246, 0.3)", "0 0 0 rgba(59, 130, 246, 0)"]
  //                       : "0 0 0 rgba(59, 130, 246, 0)"
  //                   }}
  //                   transition={{ duration: 0.8 }}
  //                 >
  //                   <div className="flex items-center gap-2">
  //                     <span>{command}</span>
  //                     {i === scanningIndex && (
  //                       <motion.div
  //                         className="flex items-center gap-1"
  //                         initial={{ opacity: 0, x: 10 }}
  //                         animate={{ opacity: 1, x: 0 }}
  //                         transition={{ duration: 0.3 }}
  //                         >
  //                         {botTyping ? (
  //                           <div className="flex gap-1">
  //                             {[0, 1, 2].map((dot) => (
  //                               <motion.div
  //                                 key={dot}
  //                                 className="w-1.5 h-1.5 bg-blue-400 rounded-full"
  //                                 animate={{ scale: [1, 1.2, 1] }}
  //                                 transition={{
  //                                   duration: 0.6,
  //                                   repeat: Infinity,
  //                                   delay: dot * 0.2
  //                                 }}
  //                               />
  //                             ))}
  //                           </div>
  //                         ) : (
  //                           <div className="text-green-400">✓</div>
  //                         )}
  //                       </motion.div>
  //                     )}
  //                   </div>
  //                 </motion.div>
  //               ))}
  //             </div>
  //           </div>
  //         </div>
  //       )
      
  //     case 'shield':
  //       return (
  //         <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-600/50 rounded-xl p-6 h-40 backdrop-blur-md relative overflow-hidden">
  //           {/* Shield animation */}
  //           <div className="absolute inset-0 flex items-center justify-center">
  //             <motion.div
  //               className="w-24 h-24 border-4 border-blue-400/50 rounded-full relative"
  //               animate={{
  //                 scale: [1, 1.1, 1],
  //                 borderColor: ["rgba(59, 130, 246, 0.3)", "rgba(59, 130, 246, 0.6)", "rgba(59, 130, 246, 0.3)"]
  //               }}
  //               transition={{
  //                 duration: 2,
  //                 repeat: Infinity
  //               }}
  //             >
  //               <motion.div
  //                 className="absolute inset-2 border-2 border-blue-400/30 rounded-full"
  //                 animate={{
  //                   scale: [1, 1.2, 1],
  //                   opacity: [0.5, 0.8, 0.5]
  //                 }}
  //                 transition={{
  //                   duration: 2,
  //                   repeat: Infinity,
  //                   delay: 0.5
  //                 }}
  //               />
  //             </motion.div>
  //           </div>
          
  //           <div className="relative z-10">
  //             <div className="text-center">
  //               <div className="text-2xl mb-2">🛡️</div>
  //               <div className="text-sm text-gray-400">Scanning...</div>
  //               <div className="text-xs text-gray-500 mt-1">URL Analysis</div>
  //             </div>
  //           </div>
  //         </div>
  //       )
      
  //     case 'watch':
  //       return (
  //         <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-600/50 rounded-xl p-6 h-40 backdrop-blur-md relative overflow-hidden">
  //           {/* Watch animation */}
  //           <div className="absolute inset-0 flex items-center justify-center">
  //             <motion.div
  //               className="w-20 h-20 border-4 border-green-400/50 rounded-full relative"
  //               animate={{
  //                 rotate: watchRotation
  //               }}
  //               transition={{
  //                 duration: 2,
  //                 ease: "easeInOut"
  //               }}
  //             >
  //               <motion.div
  //                 className="absolute top-1/2 left-1/2 w-1 h-8 bg-green-400 transform -translate-x-1/2 -translate-y-1/2 origin-bottom"
  //                 animate={{
  //                   rotate: watchRotation * 2
  //                 }}
  //                 transition={{
  //                   duration: 1.5,
  //                   ease: "easeInOut"
  //                 }}
  //               />
  //               <motion.div
  //                 className="absolute top-1/2 left-1/2 w-1 h-6 bg-green-400 transform -translate-x-1/2 -translate-y-1/2 origin-bottom"
  //                 animate={{
  //                   rotate: watchRotation * 3
  //                 }}
  //                 transition={{
  //                   duration: 1,
  //                   ease: "easeInOut"
  //                 }}
  //               />
  //             </motion.div>
  //           </div>
          
  //           <div className="relative z-10">
  //             <div className="text-center">
  //               <div className="text-2xl mb-2">👁️</div>
  //               <div className="text-sm text-gray-400">Monitoring...</div>
  //               <div className="text-xs text-gray-500 mt-1">Wallet Analysis</div>
  //             </div>
  //           </div>
  //         </div>
  //       )
      
  //     case 'trace':
  //       return (
  //         <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-600/50 rounded-xl p-6 h-40 backdrop-blur-md relative overflow-hidden">
  //           {/* Trace animation */}
  //           <div className="absolute inset-0 flex items-center justify-center">
  //             <div className="relative w-24 h-24">
  //               {/* Central node */}
  //               <motion.div
  //                 className="absolute top-1/2 left-1/2 w-4 h-4 bg-red-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"
  //                 animate={{
  //                   scale: [1, 1.5, 1],
  //                   opacity: [0.8, 1, 0.8]
  //                 }}
  //                 transition={{
  //                   duration: 2,
  //                   repeat: Infinity
  //                 }}
  //               />
              
  //               {/* Orbiting nodes */}
  //               {Array.from({ length: 6 }).map((_, i) => (
  //                 <motion.div
  //                   key={i}
  //                   className="absolute top-1/2 left-1/2 w-2 h-2 bg-red-400/60 rounded-full"
  //                   style={{
  //                     transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-20px)`
  //                   }}
  //                   animate={{
  //                     opacity: [0.3, 1, 0.3],
  //                     scale: [0.8, 1.2, 0.8]
  //                   }}
  //                   transition={{
  //                     duration: 2,
  //                     repeat: Infinity,
  //                     delay: i * 0.3
  //                   }}
  //                 />
  //               ))}
  //             </div>
  //           </div>
          
  //           <div className="relative z-10">
  //             <div className="text-center">
  //             <div className="text-2xl mb-2">🧭</div>
  //             <div className="text-sm text-gray-400">Tracing...</div>
  //             <div className="text-xs text-gray-500 mt-1">Fund Recovery</div>
  //           </div>
  //         </div>
  //       </div>
  //     )
      
  //     case 'lab':
  //       return (
  //         <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-600/50 rounded-xl p-6 h-40 backdrop-blur-md relative overflow-hidden">
  //           {/* Lab animation */}
  //           <div className="absolute inset-0 flex items-center justify-center">
  //             <div className="grid grid-cols-3 grid-rows-3 gap-2">
  //               {Array.from({ length: 9 }).map((_, i) => (
  //                 <motion.div
  //                   key={i}
  //                   className="w-4 h-4 bg-purple-400/40 rounded"
  //                   animate={{
  //                     opacity: [0.3, 1, 0.3],
  //                     scale: [0.8, 1.2, 0.8]
  //                   }}
  //                   transition={{
  //                     duration: 2,
  //                     repeat: Infinity,
  //                     delay: i * 0.2
  //                   }}
  //                 />
  //               ))}
  //             </div>
  //           </div>
          
  //           <div className="relative z-10">
  //             <div className="text-center">
  //               <div className="text-2xl mb-2">🧪</div>
  //               <div className="text-sm text-gray-400">Processing...</div>
  //               <div className="text-xs text-gray-500 mt-1">Deep Analysis</div>
  //             </div>
  //           </div>
  //         </div>
  //       )
      
  //     default:
  //       return null
  //   }
  // }

  return (
    <section 
      id="features" 
      ref={ref} 
      className="scroll-mt-20 py-20 relative will-change-scroll"
      style={{ 
        transform: 'translateZ(0)',
        contain: 'layout style paint'
      }}
    >
      {/* Background with animation-4 image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/animation-4.png)'
          }}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Commented out for now */}
        {/* 
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{
              duration: 5,
              repeat: Infinity
            }}
          >
            <motion.span
              className="inline-block mr-4 text-4xl"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity
              }}
            >
              ⚙️
            </motion.span>
            HOW IT WORKS
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Five AI-powered tools working together to keep you safe in Web3.
          </motion.p>
        </motion.div>
        */}

        {/* Features Grid - Commented out for now */}
        {/* 
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            // Special layout for the first feature (Aion Bot)
            if (index === 0) {
              return (
                <motion.div
                  key={index}
                  className="bg-transparent border border-gray-600/30 rounded-2xl p-8 backdrop-blur-sm hover:border-gray-500/50 transition-all duration-300 lg:col-span-2"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{
                    y: -5,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)"
                  }}
                >
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-6">
                      <motion.div
                        className="text-4xl"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity
                        }}
                      >
                        {feature.icon}
                      </motion.div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-300 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-400 text-lg">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-500 text-base leading-relaxed">
                      {feature.details}
                    </p>
                  </div>
                  
                  <div className="mt-6">
                    {renderFeatureAnimation(feature, index)}
                  </div>
                </motion.div>
              )
            }
            
            // Regular layout for other features
            return (
              <motion.div
                key={index}
                className="bg-transparent border border-gray-600/30 rounded-2xl p-8 backdrop-blur-sm hover:border-gray-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)"
                }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    className="text-3xl"
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  >
                    {feature.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-300 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.details}
                </p>
              </motion.div>
            )
          })}
        </div>
        */}
        
        {/* Placeholder content while sections are commented out */}
        <div className="text-center py-20">
          <h3 className="text-2xl text-gray-400 mb-4">How It Works Section</h3>
          <p className="text-gray-500">This section is temporarily hidden</p>
        </div>
      </div>
    </section>
  )
}