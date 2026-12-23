'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import FaceMeshCanvas from './project-canvases/FaceMeshCanvas'
import PoseSkeletonCanvas from './project-canvases/PoseSkeletonCanvas'
import VectorCloudCanvas from './project-canvases/VectorCloudCanvas'
import TextParticleSystemCanvas from './project-canvases/TextParticleSystemCanvas'
import BoundingBoxCanvas from './project-canvases/BoundingBoxCanvas'
import WaveGridCanvas from './project-canvases/WaveGridCanvas'
import BarChartCanvas from './project-canvases/BarChartCanvas'

const projects = [
  {
    title: 'Real-Time AI Face Swapper',
    description: 'Edge Inference',
    tech: ['PyTorch', 'ONNX', 'OpenCV', 'MobileNet'],
    canvas: <FaceMeshCanvas />,
    demoUrl: null,
    repoUrl: 'https://github.com/Mehreen-siddique/FaceSwapper',
  },
  {
    title: 'Goal Play',
    description: 'AI Gamified Fitness App',
    tech: ['MediaPipe', 'TensorFlow.js', 'React Native'],
    canvas: <PoseSkeletonCanvas />,
    demoUrl: null,
    repoUrl: 'https://github.com/Mehreen-siddique/GoalPlay',
  },
  {
    title: 'PK Legal Assistant',
    description: 'RAG Chatbot',
    tech: ['LangChain', 'OpenAI', 'Pinecone', 'FastAPI'],
    canvas: <VectorCloudCanvas />,
    demoUrl: 'https://huggingface.co/spaces/Mehreen44/PK_LegalAssitant',
    repoUrl: null,
  },
  {
    title: 'Roman Urdu Sentiment Classifier',
    description: 'ML Suite',
    tech: ['BERT', 'Hugging Face', 'Scikit-learn'],
    canvas: <TextParticleSystemCanvas />,
    demoUrl: 'https://huggingface.co/spaces/Mehreen44/Roman_Urdu_app',
    repoUrl: null,
  },
  {
    title: 'Fruit Image Classification',
    description: 'CNN',
    tech: ['TensorFlow', 'Keras', 'ResNet50'],
    canvas: <BoundingBoxCanvas />,
    demoUrl: null,
    repoUrl: 'https://github.com/Mehreen-siddique/ImageClassification',
  },
  {
    title: 'Health Insurance Predictor',
    description: 'ML Regression',
    tech: ['Scikit-learn', 'Pandas', 'XGBoost'],
    canvas: <BarChartCanvas />,
    demoUrl: 'https://huggingface.co/spaces/Mehreen44/health-insurance-predictor',
    repoUrl: null,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-accent to-secondary-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-grid-light text-lg max-w-2xl mx-auto">
            Core AI/ML projects showcasing expertise in computer vision, NLP, and predictive modeling
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-accent to-secondary-accent rounded-xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500" />
              <div className="relative h-full bg-grid-dark/40 backdrop-blur-md border border-grid-dark/50 rounded-xl overflow-hidden group-hover:border-primary-accent/50 transition-all duration-500">
                {/* 3D Canvas Container */}
                <div className="h-48 relative overflow-hidden bg-background/50">
                  {project.canvas}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <motion.h3
                    whileHover={{ x: 5 }}
                    className="text-xl font-bold text-white mb-2 group-hover:text-primary-accent transition-colors"
                  >
                    {project.title}
                  </motion.h3>
                  <p className="text-secondary-accent text-sm font-medium mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-mono rounded bg-primary-accent/10 text-primary-accent border border-primary-accent/30 group-hover:border-primary-accent group-hover:bg-primary-accent/20 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2">
                    {project.demoUrl && (
                      <motion.a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary-accent/20 text-primary-accent border border-primary-accent/50 rounded-lg text-sm font-medium hover:bg-primary-accent/30 transition-colors"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} />
                      </motion.a>
                    )}
                    {project.repoUrl && (
                      <motion.a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-accent/20 text-secondary-accent border border-secondary-accent/50 rounded-lg text-sm font-medium hover:bg-secondary-accent/30 transition-colors"
                      >
                        <span>Code</span>
                        <Github size={14} />
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
