'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, Circle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-grid-dark/30 bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Status Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Status</h3>
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Circle size={12} className="text-primary-accent fill-primary-accent" />
              </motion.div>
              <span className="text-grid-light">Available for AI/ML Roles</span>
            </div>
            <div className="flex items-center gap-2 text-grid-light text-sm">
              <MapPin size={16} className="text-secondary-accent" />
              <span>Open to remote opportunities</span>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <a
              href="mailto:mehreensiddique50@gmail.com"
              className="flex items-center gap-2 text-grid-light hover:text-primary-accent transition-colors"
            >
              <Mail size={16} className="text-secondary-accent" />
              <span className="text-sm break-all">mehreensiddique50@gmail.com</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
            <div className="flex gap-4">
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-grid-light hover:text-primary-accent transition-colors"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="text-grid-light hover:text-secondary-accent transition-colors"
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="pt-8 border-t border-grid-dark/30 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-grid-light text-sm">
            © {currentYear} Mehreen Siddique. All rights reserved.
          </p>
          <p className="text-grid-light/60 text-sm">
            Built with Next.js, Tailwind CSS, Framer Motion & Three.js
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
