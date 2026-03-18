"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export function Cta() {
  return (
    <section id="cta" className="flex flex-col items-center justify-center w-full py-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="h-[450px] md:h-[500px] overflow-hidden shadow-2xl w-full border border-border/50 rounded-3xl bg-secondary relative z-20 group">
          <motion.div 
            className="absolute inset-0 w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Image
              src="/agent-cta-background.png"
              alt="Agent CTA Background"
              className="absolute inset-0 w-full h-full object-cover object-right md:object-center opacity-90 transition-opacity group-hover:opacity-100"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </motion.div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-6 max-w-3xl"
            >
              <h2 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-balance drop-shadow-lg">
                Automate. Simplify. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Thrive.</span>
              </h2>
              <p className="text-gray-200 text-xl md:text-2xl font-medium max-w-2xl mx-auto drop-shadow-md">
                Join thousands of forward-thinking companies scaling their operations with SkyAgent.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute bottom-12 flex flex-col items-center justify-center gap-4 w-full"
            >
              <Link 
                href="#" 
                className="bg-white text-black font-bold text-lg h-14 px-8 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105 transition-all duration-300"
              >
                Start Your 30-Day Free Trial Today
              </Link>
              <span className="text-gray-300 font-medium text-sm md:text-base tracking-wide drop-shadow">
                Cancel anytime, no questions asked
              </span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
