import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Code, Cloud, Brain, Server, Cog, TrendingUp } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Java", "Python", "JavaScript", "C++", "C"]
  },
  {
    title: "Cloud Platforms", 
    icon: Cloud,
    skills: ["AWS", "Microsoft Azure", "Lambda", "S3", "EC2"]
  },
  {
    title: "AI/ML & Data Analytics",
    icon: Brain,
    skills: ["Scikit-learn", "spaCy", "NumPy", "Pandas", "Azure AI"]
  },
  {
    title: "Distributed Systems & Infrastructure",
    icon: Server,
    skills: ["Microservices", "REST APIs", "Docker", "Kubernetes", "Terraform"]
  },
  {
    title: "Development Methodologies",
    icon: Cog,
    skills: ["Agile/Scrum", "SDLC", "CI/CD", "TDD"]
  },
  {
    title: "Monitoring & DevOps",
    icon: TrendingUp,
    skills: ["GitHub Actions", "Prometheus", "Grafana", "Git"]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">Technical Skills</h2>
          <p className="text-lg text-slate-600">Comprehensive technology stack and expertise</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="space-y-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div>
                <h3 className="text-xl font-bold text-secondary mb-4 flex items-center">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                    <category.icon className="text-primary w-5 h-5" />
                  </div>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.05, duration: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <Badge 
                        variant="secondary" 
                        className="px-4 py-2 bg-white text-secondary border border-slate-200 font-medium hover:bg-slate-50 transition-colors"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
