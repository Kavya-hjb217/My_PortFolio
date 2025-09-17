import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, X, Play } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import xpnsoneImage from "@/assets/xpnsone-preview.jpg"
import preppalImage from "@/assets/preppal-preview.jpg"
import reflectImage from "@/assets/reflect-preview.jpg"

const projects = [
  {
    id: 1,
    title: "XpnsOne — AI Expense Splitting App",
    description: "Full-stack AI expense management app with automated expense splitting & settlement for individuals and groups.",
    image: xpnsoneImage,
    technologies: ["React", "Next.js", "Convex", "Inngest", "Vercel", "Gemini"],
    achievements: [
      "Built a full-stack AI expense-splitting app that automates settlements and scales with real users",
      "Integrated Clerk auth + Convex backend, cutting login latency 40%",
      "Automated workflows via Inngest CRON jobs with 95% reliability",
      "Developed responsive UI with 20+ reusable components",
      "Deployed on Vercel with CI/CD pipelines, ensuring 99.9% uptime"
    ],
    github: "#",
    demo: "#",
    featured: true
  },
  {
    id: 2,
    title: "PrepPal — AI-powered Career Coach",
    description: "AI-driven platform for mock interviews, resume generation, and career insights serving real users.",
    image: preppalImage,
    technologies: ["React", "Next.js", "NeonDB", "Prisma", "Inngest", "Vercel", "Gemini"],
    achievements: [
      "Built full-stack AI career platform with mock interviews and resume generation",
      "Designed NeonDB schema with Prisma, reducing query latency by 35%",
      "Implemented 100% protected routes via Clerk Auth",
      "Created 10+ scalable APIs with Prisma ORM",
      "Integrated Gemini API for AI insights, improving prep efficiency by 60%"
    ],
    github: "#",
    demo: "#",
    featured: true
  },
  {
    id: 3,
    title: "Reflect — AI Journal App",
    description: "Secure journal with AI prompts, mood analytics, and high-availability deployment for 100+ users.",
    image: reflectImage,
    technologies: ["React", "Next.js", "NeonDB", "Postgres", "Prisma", "Vercel", "Gemini"],
    achievements: [
      "Built full-stack AI-powered journal with user authentication",
      "Implemented daily prompts, mood analytics, and collections",
      "Designed PostgreSQL schema reducing query latency by 30%",
      "Developed responsive UI with 20+ reusable components",
      "Achieved 99.9% uptime with scalable performance"
    ],
    github: "#",
    demo: "#",
    featured: false
  }
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section id="projects" className="section-padding bg-muted/30" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="card-hover cursor-pointer group h-full" onClick={() => setSelectedProject(project)}>
                <div className="relative overflow-hidden rounded-t-lg">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Play className="h-12 w-12 text-white drop-shadow-lg" />
                    </div>
                  </div>
                  {project.featured && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Competitive Programming Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="card-hover bg-gradient-to-br from-primary/5 to-primary-glow/5">
            <CardHeader>
              <CardTitle className="text-xl">Competitive Programming & Open Source</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button variant="outline" asChild className="hover:bg-primary/5">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub Profile
                  </a>
                </Button>
                <Button variant="outline" asChild className="hover:bg-primary/5">
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    LeetCode Profile
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl gradient-text">
                  {selectedProject.title}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="aspect-video relative overflow-hidden rounded-lg">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <p className="text-muted-foreground text-lg">
                  {selectedProject.description}
                </p>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {selectedProject.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button className="flex-1" asChild>
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                  <Button variant="outline" className="flex-1" asChild>
                    <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}