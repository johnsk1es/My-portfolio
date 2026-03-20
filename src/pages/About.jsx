import Swal from "sweetalert2";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
export default function About() {
  const handleDownload = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Download Resume?",
      text: "Do you want to download the resume file?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, download",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3b82f6",
    }).then((result) => {
      if (result.isConfirmed) {
        const link = document.createElement("a");
        link.href = "/John-Marco-Paja_resume.pdf";
        link.download = "John-Marco-Paja_resume.pdf";
        link.click();
      }
    });
  };
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-[#9CD5FF] dark:bg-gray-900 text-black dark:text-white">
      {/* Right Image */}
      <motion.div
        className="flex justify-center md:justify-end"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.img
          src="/profile.jpg"
          alt="Profile"
          className="w-60 h-60 md:w-80 md:h-80 object-cover shadow-lg"
          whileHover={{ scale: 1.05 }}
        />
      </motion.div>

      {/* Left Content */}
      <motion.div
        className="max-w-2xl text-center md:text-left mb-10 md:mb-0"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-3 leading-tight">
          Hi my name is John Marco Paja
        </h2>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-3">
          I am a Bachelor of Science in Information Technology student with
          experience in web development, networking, and system design. I enjoy
          building web applications using modern technologies such as React and
          Tailwind CSS. I also have experience in system maintenance, hardware
          troubleshooting, and network setup from my internship.
        </p>

        <motion.a
          href="/John-Marco-Paja_resume.pdf"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition"
          whileHover={{ scale: 1.05 }}
        >
          <Download size={18} />
          Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
}
