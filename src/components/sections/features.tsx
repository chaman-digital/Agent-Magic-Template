"use client"

import { motion } from "framer-motion"
import { Bot, Zap, Shield, Sparkles, Code, Terminal } from "lucide-react"

const features = [
  {
    icon: <Bot className="h-6 w-6 text-primary" />,
    title: "Autonomous Agents",
    description: "Create AI agents that can think, plan, and execute complex tasks without human intervention."
  },
  {
    icon: <Zap className="h-6 w-6 text-primary" />,
    title: "Lightning Fast",
    description: "Built on edge infrastructure to deliver sub-second response times for all your agent operations."
  },
  {
    icon: <Shield className="h-6 w-6 text-primary" />,
    title: "Enterprise Security",
    description: "Bank-grade encryption and SOC2 compliance out of the box. Your data is always protected."
  },
  {
    icon: <Sparkles className="h-6 w-6 text-primary" />,
    title: "Advanced Memory",
    description: "Agents remember past interactions and learn from their mistakes to improve over time."
  },
  {
    icon: <Code className="h-6 w-6 text-primary" />,
    title: "API First",
    description: "Integrate seamlessly with your existing stack using our robust REST and GraphQL APIs."
  },
  {
    icon: <Terminal className="h-6 w-6 text-primary" />,
    title: "Custom Integrations",
    description: "Connect to hundreds of tools or build your own custom plugins with our simple SDK."
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export function Features() {
  return (
    <section id="features" className="py-24 bg-secondary/30 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Everything you need to scale
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Powerful features designed to help you build and manage AI agents at any scale.
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-8 rounded-3xl border bg-background/80 backdrop-blur-md shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 transform transition-transform group-hover:scale-110 group-hover:bg-primary/20">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
