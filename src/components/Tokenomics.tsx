'use client'
import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect, useCallback } from 'react'

const tokenomicsData = [
  {
    type: 'title',
    content: 'AION AI Token',
    description: 'Advanced Intelligence Operations Network'
  },
  {
    type: 'metric',
    icon: '🏷️',
    content: 'Token Name',
    value: 'Aion AI Token',
    description: 'Official token name'
  },
  {
    type: 'metric',
    icon: '💎',
    content: 'Symbol',
    value: '$AION',
    description: 'Trading symbol'
  },
  {
    type: 'metric',
    icon: '💰',
    content: 'Total Supply',
    value: '10,000,000',
    description: 'Fixed maximum supply'
  },
  {
    type: 'metric',
    icon: '⛓️',
    content: 'Blockchain',
    value: 'Ethereum (ERC-20)',
    description: 'Built on Ethereum network'
  },
  {
    type: 'metric',
    icon: '🔢',
    content: 'Decimals',
    value: '18',
    description: 'Standard ERC-20 precision'
  }
]

export default function Tokenomics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Use Intersection Observer for better performance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1, rootMargin: '100px' } // Increased margin
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  // Optimized carousel with proper cleanup
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    
    if (isPaused || !isVisible) return
    
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % tokenomicsData.length)
    }, 5000) // Increased from 4000ms

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPaused, isVisible])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const currentItem = tokenomicsData[currentIndex]

  return (
    <section 
      id="tokenomics" 
      className="py-20 relative scroll-mt-20 will-change-scroll" 
      style={{ 
        backgroundColor: '#000000',
        transform: 'translateZ(0)',
        contain: 'layout style paint'
      }} 
      ref={ref}
    >
      {/* Optimized Background Images */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-1/2 opacity-20 z-0"
        style={{
          backgroundImage: 'url(/animation-2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'translateZ(0)',
          contain: 'strict',
          willChange: 'auto' // Remove will-change when not animating
        }}
      />
      <div 
        className="absolute bottom-0 left-0 w-1/2 h-1/2 opacity-20 z-0"
        style={{
          backgroundImage: 'url(/animation-2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'translateZ(0)',
          contain: 'strict',
          willChange: 'auto'
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-gray-400 mb-6">
              Tokenomics
            </h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
              Discover the token specifications for the AION AI ecosystem.
            </p>
          </motion.div>

          {/* Main Interactive Display - Further Optimized */}
          <motion.div
            className="relative bg-black/20 backdrop-blur-sm border border-gray-700/30 rounded-3xl p-8 md:p-12 mb-12 min-h-[500px]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{ 
              transform: 'translateZ(0)',
              contain: 'layout style'
            }}
          >
            {/* Simplified Background Animation */}
            {isVisible && (
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-yellow-400/3 via-transparent to-yellow-600/3 rounded-full"
                  animate={{
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 120, // Much slower for better performance
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{ 
                    transform: 'translateZ(0)',
                    contain: 'strict'
                  }}
                />
              </div>
            )}
            
            {/* Content Display Area */}
            <div className="relative z-10 min-h-[300px] flex flex-col justify-center">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-center"
              >
                {currentItem.type === 'title' && (
                  <div>
                    <motion.h3 
                      className="text-5xl md:text-7xl font-bold text-gray-400 mb-6"
                    >
                      {currentItem.content}
                    </motion.h3>
                    <p className="text-xl text-gray-500 font-medium">
                      {currentItem.description}
                    </p>
                  </div>
                )}

                {currentItem.type === 'metric' && (
                  <div className="max-w-md mx-auto">
                    <motion.div
                      className="bg-black/20 border border-gray-600/30 rounded-2xl p-8 backdrop-blur-sm"
                      whileHover={{
                        borderColor: "rgba(156, 163, 175, 0.6)",
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                        scale: 1.02
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-4">{currentItem.icon}</div>
                        <h3 className="text-2xl font-bold text-gray-400 mb-3">
                          {currentItem.content}
                        </h3>
                        <motion.div 
                          className="text-3xl md:text-4xl font-bold text-gray-300 mb-2"
                          animate={{
                            scale: [1, 1.05, 1]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity
                          }}
                        >
                          {currentItem.value}
                        </motion.div>
                        {currentItem.description && (
                          <p className="text-gray-500 text-sm">
                            {currentItem.description}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Navigation Dots with Previous/Next Buttons */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-6">
                {/* Previous Button */}
                <motion.button
                  className="w-10 h-10 rounded-full bg-gray-600/50 border border-gray-500/30 flex items-center justify-center text-gray-400 hover:bg-gray-500/50 hover:text-gray-300 transition-all duration-300"
                  onClick={() => setCurrentIndex(prev => prev === 0 ? tokenomicsData.length - 1 : prev - 1)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ←
                </motion.button>
                
                {/* Dots */}
                <div className="flex items-center gap-3">
                  {tokenomicsData.map((_, i) => (
                    <motion.button
                      key={i}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        i === currentIndex 
                          ? 'bg-gray-400 shadow-lg shadow-gray-400/50' 
                          : 'bg-gray-600 hover:bg-gray-500'
                      }`}
                      onClick={() => setCurrentIndex(i)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      animate={{
                        scale: i === currentIndex ? [1, 1.2, 1] : 1
                      }}
                      transition={{
                        duration: i === currentIndex ? 2 : 0.2,
                        repeat: i === currentIndex ? Infinity : 0
                      }}
                    />
                  ))}
                </div>
                
                {/* Next Button */}
                <motion.button
                  className="w-10 h-10 rounded-full bg-gray-600/50 border border-gray-500/30 flex items-center justify-center text-gray-400 hover:bg-gray-500/50 hover:text-gray-300 transition-all duration-300"
                  onClick={() => setCurrentIndex(prev => (prev + 1) % tokenomicsData.length)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  →
                </motion.button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700/50 rounded-b-3xl overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-gray-400 to-gray-500"
                initial={{ width: "0%" }}
                animate={{ width: isPaused ? "100%" : "100%" }}
                transition={{
                  duration: isPaused ? 0 : 4,
                  ease: "linear",
                  repeat: isPaused ? 0 : Infinity
                }}
                key={currentIndex}
              />
            </div>

            {/* Corner Decorations */}
            <div className="absolute top-4 right-4">
              <motion.div
                className="w-2 h-2 bg-gray-400 rounded-full"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.5, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              />
            </div>
            
            <div className="absolute bottom-4 left-4">
              <motion.div
                className="w-2 h-2 bg-gray-400 rounded-full"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.5, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 1.5
                }}
              />
            </div>
          </motion.div>

          {/* Additional Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              { icon: '🔒', title: 'Secure', desc: 'Built on proven blockchain technology' },
              { icon: '🌐', title: 'Decentralized', desc: 'Community-governed ecosystem' },
              { icon: '⚡', title: 'Efficient', desc: 'Low fees, fast transactions' }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-black/20 border border-gray-700/30 rounded-xl p-6 text-center backdrop-blur-sm"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{
                  y: -5,
                  borderColor: "rgba(156, 163, 175, 0.5)",
                  backgroundColor: "rgba(0, 0, 0, 0.3)"
                }}
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-lg font-semibold text-gray-400 mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}