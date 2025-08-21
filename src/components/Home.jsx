import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  const [personalInfo, setPersonalInfo] = useState(null)
  const [contactLinks, setContactLinks] = useState([])

  useEffect(() => {
    fetchPersonalData()
  }, [])

  const fetchPersonalData = async () => {
    try {
      // Fetch personal info
      const infoResponse = await fetch('/api/personal-info')
      const infoData = await infoResponse.json()
      if (infoData.success && infoData.personal_info) {
        setPersonalInfo(infoData.personal_info)
      }

      // Fetch contact links
      const linksResponse = await fetch('/api/contact-links')
      const linksData = await linksResponse.json()
      if (linksData.success) {
        setContactLinks(linksData.contact_links)
      }
    } catch (error) {
      console.error('Failed to fetch personal data:', error)
    }
  }

  const getIconComponent = (iconName) => {
    const iconMap = {
      github: Github,
      linkedin: Linkedin,
      mail: Mail
    }
    return iconMap[iconName] || Mail
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
                {personalInfo?.name || 'Full Stack Developer'} &{' '}
                <span className="text-primary">AI Expert</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                {personalInfo?.bio || 'Transforming businesses through intelligent automation and scalable web solutions. Specializing in Python, AI/ML, and business optimization strategies.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/projects">
                <Button size="lg" className="group">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              {personalInfo?.resume_url ? (
                <Button variant="outline" size="lg" asChild>
                  <a href={personalInfo.resume_url} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              ) : (
                <Button variant="outline" size="lg">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              )}
            </div>

            <div className="flex space-x-6">
              {contactLinks.map((link) => {
                const IconComponent = getIconComponent(link.icon)
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <IconComponent className="h-6 w-6" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Image/Visual Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"></div>
              
              {/* Main image container */}
              <div className="relative bg-card rounded-2xl p-8 shadow-2xl border border-border">
                <img
                  src="/src/assets/K9zkx50N3MET.webp"
                  alt="AI and Python Development"
                  className="w-full h-auto rounded-lg"
                />
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium shadow-lg">
                  Python Expert
                </div>
                <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-medium shadow-lg">
                  AI/ML Specialist
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">5+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">20+</div>
            <div className="text-sm text-muted-foreground">AI Models Deployed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">100%</div>
            <div className="text-sm text-muted-foreground">Client Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Home

