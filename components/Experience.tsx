'use client'

import { motion } from 'framer-motion'
import { Cpu, Zap, Target, ChevronRight } from 'lucide-react'

const experiences = [
  {
    company: 'DevsropeAI',
    role: 'AI Engineering Intern',
    period: 'Jan 2026 – Apr 2026 (3 Months)',
    icon: <Cpu size={24} />,
    achievements: [
      'Delivered 3 production ML microservices integrating computer vision and NLP models into enterprise workflows',
      'Cut manual data-extraction time to zero by building an automated FastAPI document processing pipeline',
      'Reduced model deployment latency by profiling inference bottlenecks and applying targeted optimizations',
    ],
  },
  {
    company: 'Quantum Hashklink Pvt Ltd',
    role: 'Flutter Development Intern',
    period: '2025 (3 Months)',
    icon: <Zap size={24} />,
    achievements: [
      '90% first-submission pass rate across 3+ production features in a client-facing agile team',
      'Zero auth incidents across Android & iOS after integrating Firebase Auth, Firestore, and Cloud Functions with sub-500ms real-time sync',
      'Eliminated 2 full sprint revision cycles through pixel-perfect Figma-to-Flutter translation',
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
}

const nodeVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
}

export default function Experience() {
  return (
    <section id="about" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
            Experience
          </h2>
          <p className="text-grid-light text-lg max-w-2xl mx-auto">
            Professional journey through AI engineering and mobile development
          </p>
        </motion.div>

        {/* AI Pipeline Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Pipeline connection line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-accent via-secondary-accent to-primary-accent opacity-30" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={nodeVariants}
              className="relative mb-12 last:mb-0"
            >
              {/* Timeline node */}
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="absolute left-6 w-4 h-4 rounded-full bg-primary-accent shadow-[0_0_20px_rgba(0,255,135,0.5)] z-10"
              >
                <motion.div
                  whileHover={{ scale: 1.5, opacity: 1 }}
                  className="absolute inset-0 rounded-full bg-primary-accent opacity-0 blur-md transition-opacity"
                />
              </motion.div>

              {/* Experience card */}
              <motion.div
                whileHover={{ x: 10 }}
                className="ml-16 relative group"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-accent/20 to-secondary-accent/20 rounded-lg opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                <div className="relative bg-grid-dark/40 backdrop-blur-md border border-grid-dark/50 rounded-lg p-6 group-hover:border-primary-accent/50 transition-all duration-500">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-primary-accent p-2 bg-primary-accent/10 rounded-lg">
                      {exp.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {exp.company}
                      </h3>
                      <p className="text-secondary-accent font-medium mb-1">
                        {exp.role}
                      </p>
                      <p className="text-grid-light text-sm">
                        {exp.period}
                      </p>
                    </div>
                  </div>

                  {/* Pipeline execution indicator */}
                  <div className="flex items-center gap-2 mb-4 text-primary-accent text-xs font-mono">
                    <Target size={14} />
                    <span>EXECUTING</span>
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-primary-accent"
                    />
                  </div>

                  {/* Achievements */}
                  <ul className="space-y-3">
                    {exp.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3 text-grid-light group/item"
                      >
                        <ChevronRight
                          size={16}
                          className="text-primary-accent mt-1 flex-shrink-0 group-hover/item:text-secondary-accent transition-colors"
                        />
                        <span className="group-hover/item:text-white transition-colors">
                          {achievement}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
