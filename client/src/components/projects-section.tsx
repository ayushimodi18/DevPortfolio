import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Eye, BarChart3, Check } from "lucide-react";

const projects = [
  {
    title: "Data Pipeline Development",
    description: "Robust data pipeline for ingesting and processing complex datasets",
    icon: Database,
    iconColor: "bg-primary/10 text-primary",
    features: [
      "Engineered data pipeline with AWS Lambda, S3, and IAM",
      "Microservice architecture with RESTful APIs", 
      "Spring Boot implementation for data management"
    ],
    technologies: ["AWS Lambda", "Spring Boot", "MySQL", "Java"]
  },
  {
    title: "Scalable Image Detection System",
    description: "Low-latency platform for real-time image inference at the edge",
    icon: Eye,
    iconColor: "bg-accent/10 text-accent",
    features: [
      "Python and Raspberry Pi integration",
      "Asynchronous, fault-tolerant data pipelines",
      "Production-scale cloud telemetry simulation"
    ],
    technologies: ["Python", "AWS SQS", "DynamoDB", "ML"]
  },
  {
    title: "Netflix Ratings Analysis",
    description: "Large-scale data analytics pipeline using Apache Spark",
    icon: BarChart3,
    iconColor: "bg-success/10 text-success",
    features: [
      "Processed millions of Netflix ratings and metadata",
      "Full SDLC implementation and testing",
      "Optimized Spark configurations for performance"
    ],
    technologies: ["Apache Spark", "EXPANSE SDSC", "Big Data", "Analytics"]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">Featured Projects</h2>
          <p className="text-lg text-slate-600">Showcasing technical expertise and problem-solving skills</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-50 hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-6">
                    <div className={`w-12 h-12 ${project.iconColor} rounded-lg flex items-center justify-center mb-4`}>
                      <project.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-secondary mb-2">{project.title}</h3>
                    <p className="text-slate-600">{project.description}</p>
                  </div>
                  
                  <div className="space-y-3 mb-6 flex-1">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-slate-600">
                        <Check className="text-success w-4 h-4 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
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
