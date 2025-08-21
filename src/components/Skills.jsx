import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Code, 
  Brain, 
  Database, 
  Cloud, 
  Smartphone, 
  TrendingUp,
  Zap,
  Globe
} from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 95 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "SQL", level: 88 },
        { name: "Java", level: 75 },
        { name: "Go", level: 70 }
      ]
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI & Machine Learning",
      skills: [
        { name: "TensorFlow", level: 90 },
        { name: "PyTorch", level: 85 },
        { name: "Scikit-learn", level: 92 },
        { name: "Pandas", level: 95 },
        { name: "NumPy", level: 93 },
        { name: "OpenCV", level: 80 }
      ]
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Web Development",
      skills: [
        { name: "React", level: 92 },
        { name: "Node.js", level: 88 },
        { name: "Flask", level: 90 },
        { name: "Django", level: 85 },
        { name: "FastAPI", level: 87 },
        { name: "Next.js", level: 82 }
      ]
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Databases & Storage",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "Redis", level: 80 },
        { name: "Elasticsearch", level: 75 },
        { name: "SQLite", level: 88 },
        { name: "MySQL", level: 82 }
      ]
    },
    {
      icon: <Cloud className="h-6 w-6" />,
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 85 },
        { name: "Docker", level: 88 },
        { name: "Kubernetes", level: 75 },
        { name: "CI/CD", level: 82 },
        { name: "Terraform", level: 70 },
        { name: "Azure", level: 78 }
      ]
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Business & Analytics",
      skills: [
        { name: "Data Analysis", level: 92 },
        { name: "Process Optimization", level: 88 },
        { name: "Business Intelligence", level: 85 },
        { name: "Project Management", level: 87 },
        { name: "Agile/Scrum", level: 90 },
        { name: "Strategic Planning", level: 83 }
      ]
    }
  ]

  const tools = [
    "VS Code", "PyCharm", "Jupyter", "Git", "GitHub", "GitLab",
    "Jira", "Confluence", "Slack", "Figma", "Postman", "Tableau"
  ]

  const certifications = [
    "AWS Certified Solutions Architect",
    "Google Cloud Professional ML Engineer",
    "Certified Scrum Master (CSM)",
    "TensorFlow Developer Certificate"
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
            Skills & Expertise
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit spanning full-stack development, AI/ML, and business optimization
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Tools & Technologies
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="px-3 py-1 text-sm"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  <Smartphone className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Certifications & Achievements
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">
                      {cert}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

