'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Terminal, CheckCircle, AlertCircle } from 'lucide-react'

export default function Contact() {
 	const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 3000)
    }, 1500)
  }

  return (
    <section id="contact" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
            Contact
          </h2>
          <p className="text-grid-light text-lg max-w-2xl mx-auto">
            Let's collaborate on AI/ML projects
          </p>
        </motion.div>

        {/* API Playground/Terminal Styled Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-accent to-secondary-accent rounded-lg opacity-10 blur-xl" />
          
          <div className="relative bg-grid-dark/80 backdrop-blur-md border border-grid-dark/50 rounded-lg overflow-hidden">
            {/* Terminal Header */}
            <div className="bg-grid-dark/90 px-4 py-3 border-b border-grid-dark/50 flex items-center gap-3">
              <Terminal size={18} className="text-primary-accent" />
              <code className="text-sm font-mono text-grid-light">
                POST /v1/contact
              </code>
              <div className="flex-1" />
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Request Headers */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-secondary-accent">
                  <span>//</span>
                  <span>Request Headers</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <label className="text-xs font-mono text-primary-accent w-32 shrink-0">
                      "name":
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder='"Your Name"'
                      className="flex-1 bg-background/50 border border-grid-dark/50 rounded px-3 py-2 text-sm font-mono text-grid-light focus:border-primary-accent focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <label className="text-xs font-mono text-primary-accent w-32 shrink-0">
                      "email":
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder='"your@email.com"'
                      className="flex-1 bg-background/50 border border-grid-dark/50 rounded px-3 py-2 text-sm font-mono text-grid-light focus:border-primary-accent focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono text-primary-accent">
                      "message":
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder='"Your message..."'
                      rows={5}
                      className="w-full bg-background/50 border border-grid-dark/50 rounded px-3 py-2 text-sm font-mono text-grid-light focus:border-primary-accent focus:outline-none transition-colors resize-none"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={status === 'sending'}
                className="w-full md:w-auto px-6 py-3 bg-primary-accent text-background font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      <Terminal size={20} />
                    </motion.div>
                    <span>Processing...</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle size={20} />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Request</span>
                  </>
                )}
              </motion.button>

              {/* Status Message */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-400 text-sm font-mono"
                >
                  <CheckCircle size={16} />
                  <span>200 OK - Message delivered successfully</span>
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
