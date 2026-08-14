'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Download } from 'lucide-react'
import ThreeScene from './ThreeScene'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-primary-accent font-semibold mb-4 text-lg"
          >
            AI Software Engineer / ML Engineer / Data Scientist
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-grid-light to-secondary-accent bg-clip-text text-transparent"
          >
            Mehreen Siddique
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-grid-light mb-8 max-w-xl leading-relaxed"
          >
            Building intelligent systems that see, understand, and interact with the world through advanced computer vision and machine learning.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <motion.a
              href="/Mehreen_Siddique_AI_Engineer.pdf"
              download="Mehreen_Siddique_AI_Engineer.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-primary-accent text-background font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Download size={20} />
              Download Resume
            </motion.a>
            
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border-2 border-secondary-accent text-secondary-accent font-semibold rounded-lg hover:bg-secondary-accent hover:text-white transition-all"
            >
              View Projects
            </motion.a>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex gap-4"
          >
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#00FF87' }}
              whileTap={{ scale: 0.9 }}
              className="text-grid-light hover:text-primary-accent transition-colors"
            >
              <Github size={28} />
            </motion.a>
            <motion.a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, color: '#6366F1' }}
              whileTap={{ scale: 0.9 }}
              className="text-grid-light hover:text-secondary-accent transition-colors"
            >
              <Linkedin size={28} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Side - 3D Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative h-[500px] lg:h-[600px] w-full"
        >
          <ThreeScene />
        </motion.div>
      </div>
    </section>
  )
}
