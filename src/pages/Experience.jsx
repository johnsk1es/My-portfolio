import { motion } from "framer-motion";
export default function Experience() {
  return (
    <section className="mx-auto min-h-screen flex flex-col items-center justify-center container p-4 bg-white dark:bg-gray-900 text-black dark:text-white">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-6"
      >
        <h2 className="text-3xl font-bold text-center mb-3 text-black dark:text-white">
          My Experience
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-3 text-center">
          Here are some of my recent experiences:
        </p>
      </motion.div>
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0 }}
          viewport={{ once: true }}
          className="card w-80 bg-base-100 shadow-md"
        >
          <div className="card-body">
            <h3 className="card-title text-2xl font-bold mb-3 leading-tight">
              Portfolio Website
            </h3>
            <p className="mb-2">
              Built a responsive personal portfolio using React and Tailwind CSS
              to showcase my projects and skills.
            </p>
            <p className="text-sm text-gray-500">Tools: React, Tailwind CSS</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="card w-80 bg-base-100 shadow-md"
        >
          <div className="card-body">
            <h2 className="card-title text-2xl font-bold mb-3 leading-tight">
              Cafe Management System
            </h2>
            <p className="mb-2">
              Designed a system for managing orders and reservations as part of
              a school project.
            </p>
            <p className="text-sm text-gray-500">
              Tools: HTML, CSS, JavaScript, PHP
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="card w-80 bg-base-100 shadow-md"
        >
          <div className="card-body">
            <h2 className="card-title text-2xl font-bold mb-3 leading-tight">
              UI Dashboard Design
            </h2>
            <p className="mb-2">
              Created a modern dashboard interface with responsive layout and
              navigation.
            </p>
            <p className="text-sm text-gray-500">Tools: React, Tailwind CSS</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
