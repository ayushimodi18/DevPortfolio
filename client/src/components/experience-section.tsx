import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, TrendingUp, Users } from "lucide-react";

const experiences = [
  {
    title: "Software Engineer Intern",
    company: "SPECTRICS SOLUTIONS",
    period: "Nov 2023 – Jun 2024",
    responsibilities: [
      "Developed server-side backend for travel and accommodation system",
      "Implemented modular Search API using Strategy Pattern and Dijkstra's Algorithm",
      "Unit tested components with JUnit for quality assurance"
    ],
    technologies: ["Java", "Spring Boot", "Gradle", "JUnit"],
    impact: "15% traffic improvement",
    iconColor: "bg-primary/10 text-primary"
  },
  {
    title: "Software Engineering Intern",
    company: "WEBNYS TECHNOLOGIES", 
    period: "Aug 2023 – Oct 2023",
    responsibilities: [
      "Developed AI assistant with personalized recommendations",
      "Built scalable backend APIs with Flask/Django",
      "Deployed application using Docker and GitHub Actions"
    ],
    technologies: ["Python", "Flask", "Django", "spaCy", "Docker"],
    impact: "15% increase in user engagement",
    iconColor: "bg-accent/10 text-accent"
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">Work Experience</h2>
          <p className="text-lg text-slate-600">Professional journey in software engineering</p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white shadow-sm border border-slate-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-secondary">{exp.title}</h3>
                      <p className="text-lg text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="text-slate-500 font-medium mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-secondary mb-3">Key Responsibilities</h4>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((responsibility, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-slate-600">
                            <ChevronRight className="text-primary text-sm mt-1 flex-shrink-0 w-4 h-4" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-secondary mb-3">Technologies & Impact</h4>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {exp.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="secondary" className={`${exp.iconColor.split(' ')[0]}/10 ${exp.iconColor.split(' ')[1]} text-xs`}>
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="bg-success/10 border border-success/20 rounded-lg p-3 flex items-center">
                        <TrendingUp className="text-success mr-2 w-4 h-4" />
                        <span className="text-success font-medium">{exp.impact}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
