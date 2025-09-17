import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, MapPin, Download, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const experiences = [
  {
    title: "Web Developer Intern",
    company: "Digital Inclined Pvt. Ltd.",
    location: "Noida",
    period: "June 2025 - August 2025",
    achievements: [
      "Supported e-commerce operations by integrating REST APIs across 3+ platforms",
      "Reduced customer-reported issues by ~30% through comprehensive testing and QA",
      "Implemented edge case handling and backend optimizations",
      "Improved API response times and system reliability"
    ],
    certificate: true
  },
  {
    title: "Director of Corporate Relations",
    company: "Technical Council, DTU",
    location: "Delhi Technological University",
    period: "February 2025 - Present",
    achievements: [
      "Led a 100+ member student team managing corporate outreach and partnerships",
      "Secured ₹2.5+ Lakh in sponsorships for DTU's annual tech fest",
      "Drove targeted outreach and crafted high-conversion proposals",
      "Negotiated with 15+ companies across tech, consulting, and startup domains"
    ],
    certificate: false
  }
]

const achievements = [
  "CBSE Rank 1 in Class 10 Board Exams (2019), Jaisalmer district",
  "Certified Trekker - Triund, Snowline, and Hampta Pass Chandratal treks",
  "Mentor in Desh Ke Mentor program for Class 10 & 12 students"
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const handleDownloadCertificate = () => {
    const link = document.createElement('a')
    link.href = '/Internship_Certificate.pdf'
    link.download = 'Kavya_Barodia_Internship_Certificate.pdf'
    link.click()
  }

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid gap-8 mb-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="card-hover">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl font-bold gradient-text">{exp.title}</CardTitle>
                      <p className="text-lg font-semibold text-muted-foreground">{exp.company}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                    {exp.certificate && (
                      <Button
                        variant="outline"
                        onClick={handleDownloadCertificate}
                        className="flex items-center gap-2 hover:bg-primary/5"
                      >
                        <Download className="h-4 w-4" />
                        Certificate
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="card-hover bg-gradient-to-br from-primary/5 to-primary-glow/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Award className="h-6 w-6 text-primary" />
                Achievements & Extracurricular
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  >
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{achievement}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}