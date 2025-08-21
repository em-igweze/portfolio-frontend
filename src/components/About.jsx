import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Brain, Code, TrendingUp, Users } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Full Stack Development",
      description: "Building scalable web applications with modern technologies and best practices."
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI & Machine Learning",
      description: "Developing intelligent solutions using Python, TensorFlow, and cutting-edge ML frameworks."
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Business Optimization",
      description: "Streamlining processes and improving efficiency through data-driven insights and automation."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Leadership",
      description: "Leading cross-functional teams to deliver high-impact projects on time and within budget."
    }
  ]

  const values = [
    "Innovation", "Quality", "Collaboration", "Continuous Learning", 
    "Problem Solving", "User-Centric Design"
  ]

  return (
    <section className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            About Me
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about leveraging technology to solve complex business challenges 
            and create meaningful impact through innovative solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Personal Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-foreground">My Journey</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                With over 5 years of experience in full-stack development and AI/ML, 
                I've had the privilege of working with diverse teams to build solutions 
                that drive real business value. My journey began with a fascination for 
                how technology can transform traditional business processes.
              </p>
              <p>
                I specialize in Python-based solutions, from web applications using 
                Django and Flask to sophisticated machine learning models that automate 
                decision-making processes. My approach combines technical expertise with 
                a deep understanding of business needs.
              </p>
              <p>
                When I'm not coding, you'll find me exploring the latest developments 
                in AI research, contributing to open-source projects, or mentoring 
                aspiring developers in the community.
              </p>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
              <img
                src="/src/assets/Tf0voAZbUdEP.jpeg"
                alt="Business Optimization"
                className="relative w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
        >
          {highlights.map((highlight, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-foreground mb-8">Core Values</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {values.map((value, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-4 py-2 text-sm font-medium"
              >
                {value}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

