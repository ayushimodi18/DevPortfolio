import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, Code, Download } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    value: "ayushimodi818@gmail.com",
    href: "mailto:ayushimodi818@gmail.com"
  },
  {
    icon: Linkedin,
    title: "LinkedIn", 
    value: "modi-ayushi",
    href: "https://linkedin.com/in/modi-ayushi"
  },
  {
    icon: Github,
    title: "GitHub",
    value: "ayushimodi18",
    href: "https://github.com/ayushimodi18"
  },
  {
    icon: Code,
    title: "LeetCode",
    value: "ayushimodi",
    href: "https://leetcode.com/u/ayushimodi/"
  }
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-secondary text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            I'm always interested in discussing new opportunities, innovative projects, and collaboration in software engineering.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="bg-white/10 hover:bg-white/20 rounded-xl p-6 transition-colors duration-200 group block"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <link.icon className="w-8 h-8 mx-auto mb-4 group-hover:scale-110 transition-transform duration-200" />
              <h3 className="font-semibold mb-2">{link.title}</h3>
              <p className="text-slate-300 text-sm">{link.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white/10 border-white/20 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Make an Impact</h3>
              <p className="text-slate-300 mb-6">
                Currently seeking full-time Software Engineer positions where I can contribute to building scalable, 
                innovative solutions while continuing to grow my expertise in distributed systems and cloud technologies.
              </p>
              <Button 
                className="bg-primary hover:bg-blue-700 text-white font-medium"
                asChild
              >
                <a href="/Ayushi_Jigneshkumar_Modi_Resume.pdf" download>
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
