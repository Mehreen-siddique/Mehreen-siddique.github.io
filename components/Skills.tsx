'use client'

import { motion } from 'framer-motion'
import { Cpu, Brain, Database, Eye, Server } from 'lucide-react'

const skillsData = {
  'LLMs & GenAI': [
    { name: 'GPT-4', level: 'Advanced' },
    { name: 'Claude', level: 'Advanced' },
    { name: 'LangChain', level: 'Expert' },
    { name: 'Hugging Face', level: 'Advanced' },
    { name: 'Prompt Engineering', level: 'Expert' },
    { name: 'RAG Systems', level: 'Advanced' },
  ],
  'NLP & Deep Learning': [
    { name: 'Transformers', level: 'Expert' },
    { name: 'BERT', level: 'Advanced' },
    { name: 'PyTorch', level: 'Expert' },
    { name: 'TensorFlow', level: 'Advanced' },
    { name: 'NLTK/SpaCy', level: 'Advanced' },
    { name: 'Attention Mechanisms', level: 'Expert' },
  ],
  'ML & Data': [
    { name: 'Scikit-learn', level: 'Expert' },
    { name: 'Pandas', level: 'Expert' },
    { name: 'NumPy', level: 'Expert' },
    { name: 'XGBoost', level: 'Advanced' },
    { name: 'Data Visualization', level: 'Advanced' },
    { name: 'Feature Engineering', level: 'Expert' },
  ],
  'Computer Vision': [
    { name: 'OpenCV', level: 'Expert' },
    { name: 'YOLO', level: 'Advanced' },
    { name: 'ResNet', level: 'Advanced' },
    { name: 'Object Detection', level: 'Expert' },
    { name: 'Image Segmentation', level: 'Advanced' },
    { name: 'Facial Recognition', level: 'Advanced' },
  ],
  'Deployment/Tools': [
    { name: 'FastAPI', level: 'Advanced' },
    { name: 'Streamlit', level: 'Advanced' },
    { name: 'HuggingFace Spaces', level: 'Advanced' },
    { name: 'Firebase', level: 'Advanced' },
    { name: 'Git/GitHub', level: 'Expert' },
    { name: 'Flutter', level: 'Advanced' },
    { name: 'TensorFlow Lite', level: 'Intermediate' },
  ],
}

const categoryIcons: Record<string, React.ReactNode> = {
  'LLMs & GenAI': <Brain size={24} />,
  'NLP & Deep Learning': <Cpu size={24} />,
  'ML & Data': <Database size={24} />,
  'Computer Vision': <Eye size={24} />,
  'Deployment/Tools': <Server size={24} />,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
            Skills & Frameworks
          </h2>
          <p className="text-grid-light text-lg max-w-2xl mx-auto">
            Expertise across the AI/ML stack with focus on cutting-edge technologies
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {Object.entries(skillsData).map(([category, skills]) => (
            <motion.div
              key={category}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-accent to-secondary-accent rounded-lg opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-300" />
              <div className="relative bg-grid-dark/50 backdrop-blur-sm border border-grid-dark rounded-lg p-6 group-hover:border-primary-accent/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-primary-accent">
                    {categoryIcons[category]}
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {category}
                  </h3>
                </div>
                
                <div className="space-y-3">
                  {skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ x: 5 }}
                      className="flex items-center justify-between group/skill"
                    >
                      <span className="text-grid-light group-hover/skill:text-primary-accent transition-colors">
                        {skill.name}
                      </span>
                      <span className="px-2 py-1 text-xs font-mono rounded bg-secondary-accent/20 text-secondary-accent border border-secondary-accent/30 group-hover/skill:border-secondary-accent group-hover/skill:bg-secondary-accent/30 transition-all">
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
