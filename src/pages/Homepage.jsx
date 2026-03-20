import { motion } from "framer-motion";

export default function Homepage() {
   const scrollToAbout = (e) => {
    e.preventDefault(); // prevent default jump
    const section = document.querySelector("#about");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-white dark:bg-gray-900 text-black dark:text-white">

      {/* Left Content */}
      <motion.div
        className="max-w-2xl text-center md:text-left mb-10 md:mb-0"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">
          Welcome to My Portfolio
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-3">
          I'm a passionate developer who loves building web applications,
          solving problems, and creating modern digital experiences.
          Explore my projects, skills, and experience below.
        </p>

        <motion.a
      href="#about"
      className="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={scrollToAbout}
    >
      About Me
    </motion.a>

      </motion.div>

      {/* Right Image */}
      <motion.div
        className="flex justify-center md:justify-end"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.img
          src="/profile.jpg"
          alt="Profile"
          className="w-60 h-60 md:w-80 md:h-80 object-cover rounded-full shadow-lg"
          whileHover={{ scale: 1.1 }}
        />
      </motion.div>

    </section>
  );
}