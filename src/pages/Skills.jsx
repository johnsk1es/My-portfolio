import { motion } from "framer-motion";
export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto min-h-screen py-16 max-w-6xl mx-auto px-6 flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Title */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-3 text-black dark:text-white">
            My Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-3 text-center">
            Here are some of my technical skills:
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center text-center">
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            HTML
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            CSS
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            Tailwind
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            JavaScript
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            React
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            PHP
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            MySQL
          </div>
          <div className="p-6 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300">
            Networking
          </div>
        </div>
      </motion.div>
    </section>
  );
}
