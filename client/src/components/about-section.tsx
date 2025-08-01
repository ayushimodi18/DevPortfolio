import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Code, Award, CheckCircle } from "lucide-react";

export default function AboutSection() {
  const achievements = [
    "15% traffic improvement with Search API implementation",
    "15% increase in user engagement through AI assistant", 
    "Proficient in AWS, Azure, and distributed systems",
    "Experience in Agile development environments"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">About Me</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Driven software engineer with expertise in distributed systems, cloud computing, and AI/ML
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-secondary mb-6">Current Focus</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary">Master of Computer Science</h4>
                  <p className="text-slate-600">The University of Texas at Arlington (Aug 2024 – May 2026)</p>
                  <p className="text-sm text-slate-500">CGPA: 3.67/4.00</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Code className="text-accent w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary">Software Engineering</h4>
                  <p className="text-slate-600">Specializing in distributed systems, cloud architecture, and scalable backend development</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="text-success w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-secondary">Recognition</h4>
                  <p className="text-slate-600">AdaMarie Professional Network Scholarship Recipient & Grace Hopper Celebration 2025 Attendee</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-50">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-secondary mb-6">Key Achievements</h3>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-slate-600">{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
