import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, TrendingUp, Users, Award } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: "Senior Full Stack Developer & AI Specialist",
      company: "TechInnovate Solutions",
      location: "Remote",
      period: "2022 - Present",
      type: "Full-time",
      description: "Leading the development of AI-powered business solutions and full-stack applications. Architected and implemented machine learning pipelines that improved client operational efficiency by 40%. Mentored a team of 5 developers and established best practices for AI/ML integration.",
      achievements: [
        "Developed 15+ AI-powered applications serving 10,000+ users",
        "Reduced client operational costs by $2M annually through automation",
        "Led migration to microservices architecture improving system reliability by 99.9%",
        "Implemented CI/CD pipelines reducing deployment time by 80%"
      ],
      technologies: ["Python", "TensorFlow", "React", "AWS", "Docker", "PostgreSQL"]
    },
    {
      title: "Business Optimization Consultant",
      company: "Strategic Analytics Corp",
      location: "New York, NY",
      period: "2020 - 2022",
      type: "Contract",
      description: "Specialized in analyzing business processes and implementing data-driven optimization strategies. Worked with Fortune 500 companies to streamline operations and improve decision-making through advanced analytics and automation.",
      achievements: [
        "Optimized supply chain processes for 3 major retailers, saving $5M annually",
        "Developed predictive models improving demand forecasting accuracy by 35%",
        "Created automated reporting systems reducing manual work by 60%",
        "Trained 50+ employees on data analysis and process improvement"
      ],
      technologies: ["Python", "Tableau", "SQL", "Excel", "Power BI", "R"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Dynamics",
      location: "San Francisco, CA",
      period: "2019 - 2020",
      type: "Full-time",
      description: "Developed and maintained web applications for various clients across different industries. Focused on creating scalable, user-friendly solutions using modern web technologies and agile development practices.",
      achievements: [
        "Built 8 production web applications with 99.5% uptime",
        "Improved application performance by 50% through optimization",
        "Collaborated with UX/UI designers to enhance user experience",
        "Implemented automated testing reducing bugs by 70%"
      ],
      technologies: ["JavaScript", "React", "Node.js", "MongoDB", "Express", "Git"]
    },
    {
      title: "Junior Python Developer",
      company: "DataTech Innovations",
      location: "Austin, TX",
      period: "2018 - 2019",
      type: "Full-time",
      description: "Started my professional journey focusing on Python development and data analysis. Contributed to various projects involving data processing, web scraping, and basic machine learning implementations.",
      achievements: [
        "Developed data processing scripts handling 1M+ records daily",
        "Created web scraping tools for market research",
        "Contributed to 5 open-source Python libraries",
        "Completed AWS certification and cloud migration project"
      ],
      technologies: ["Python", "Django", "Pandas", "BeautifulSoup", "MySQL", "Linux"]
    }
  ]

  const education = [
    {
      degree: "Master of Science in Computer Science",
      school: "Stanford University",
      location: "Stanford, CA",
      period: "2016 - 2018",
      focus: "Artificial Intelligence & Machine Learning",
      achievements: ["GPA: 3.9/4.0", "Research in Deep Learning", "Teaching Assistant for AI courses"]
    },
    {
      degree: "Bachelor of Science in Software Engineering",
      school: "University of California, Berkeley",
      location: "Berkeley, CA",
      period: "2012 - 2016",
      focus: "Software Development & Systems Design",
      achievements: ["Magna Cum Laude", "Dean's List (6 semesters)", "Computer Science Honor Society"]
    }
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
            Professional Experience
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A journey of continuous learning and impactful contributions across diverse projects and organizations
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Work Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="relative overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          {exp.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-3">
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="h-4 w-4" />
                            <span className="font-medium">{exp.company}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {exp.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-6">
                      {exp.description}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3 flex items-center">
                        <Award className="h-4 w-4 mr-2" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-8">Education</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <Card key={index} className="h-full">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {edu.degree}
                  </h3>
                  <div className="flex flex-col space-y-2 text-muted-foreground mb-4">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4" />
                      <span className="font-medium">{edu.school}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{edu.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    <strong>Focus:</strong> {edu.focus}
                  </p>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Achievements</h4>
                    <ul className="space-y-1">
                      {edu.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-xs text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

