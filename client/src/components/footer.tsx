import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p>&copy; 2024 Ayushi Jigneshkumar Modi. All rights reserved.</p>
          <p className="text-sm mt-2 md:mt-0">Built with passion for software engineering excellence</p>
        </motion.div>
      </div>
    </footer>
  );
}
