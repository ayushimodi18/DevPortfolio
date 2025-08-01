import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, University } from "lucide-react";

const educationData = [
  {
    degree: "Master of Computer Science",
    institution: "The University of Texas at Arlington",
    period: "Aug 2024 – May 2026",
    gpa: "CGPA: 3.67/4.00",
    icon: University,
    iconColor: "bg-primary/10 text-primary",
    coursework: [
      "Data Analysis & Modeling Techniques",
      "Design & Analysis of Algorithms", 
      "Database Systems",
      "Software Engineering I Analysis Design Testing",
      "Data Mining",
      "Cloud Computing & Big Data",
      "Numerical Methods",
      "Software Engineering II Management Maintenance & QA",
      "Machine Learning"
    ]
  },
  {
    degree: "Bachelor of Engineering",
    institution: "Gujarat Technological University",
    period: "Aug 2020 – May 2024",
    gpa: "CGPA: 3.9/4.00",
    icon: GraduationCap,
    iconColor: "bg-accent/10 text-accent",
    coursework: [
      "Operating Systems",
      "Computer Architecture",
      "Algorithms",
      "Machine Learning",
      "Networking",
      "Web Application Development",
      "Cloud Computing",
      "Distributed Systems",
      "Database Systems",
      "Software Engineering",
      "Data Structures"
    ]
  }
];

export default function EducationSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">Education</h2>
          <p className="text-lg text-slate-600">Academic foundation and continuous learning</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-50 h-full">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`w-16 h-16 ${edu.iconColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <edu.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-secondary">{edu.degree}</h3>
                      <p className={`font-medium ${index === 0 ? 'text-primary' : 'text-accent'}`}>
                        {edu.institution}
                      </p>
                      <p className="text-slate-600">{edu.period}</p>
                      <p className="text-sm text-slate-500">{edu.gpa}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-secondary mb-3">
                      {index === 0 ? 'Relevant Coursework' : 'Computer Engineering Coursework'}
                    </h4>
                    <div className="grid grid-cols-1 gap-2 text-sm text-slate-600">
                      {edu.coursework.map((course, courseIndex) => (
                        <motion.span 
                          key={courseIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: courseIndex * 0.05, duration: 0.3 }}
                          viewport={{ once: true }}
                        >
                          • {course}
                        </motion.span>
                      ))}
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
