import { motion } from "framer-motion";
import Swal from "sweetalert2";
export default function Projects() {
  const handleVisit = (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Want to visit?",
      text: "You will be redirected to the Facebook page.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, visit",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3b82f6",
    }).then((result) => {
      if (result.isConfirmed) {
        window.open("https://www.facebook.com/CS.Silang/", "_blank");
      }
    });
  };

  return (
    <section
      id="projects"
      className="mx-auto min-h-screen px-6 flex flex-col items-center justify-center bg-[#9CD5FF]"
    >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-6"
      >
        <h2 className="text-3xl font-bold mb-3 text-black dark:text-white">
          Project
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Here are some of my recent projects:
        </p>
      </motion.div>

      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="card bg-white w-70 shadow-sm mx-auto rounded-lg overflow-hidden"
      >
        <figure className="relative w-full h-48">
          <a href="https://www.facebook.com/CS.Silang/" onClick={handleVisit}>
            <img
              src="countryside.jpg"
              alt="CS Silang"
              className="w-full h-full object-cover transition duration-300 transform hover:scale-105 hover:brightness-75"
            />

            {/* Overlay Text */}
            <span className="absolute inset-0 flex items-center justify-center text-white text-lg font-bold opacity-0 transition duration-300 hover:opacity-100">
              Visit Now
            </span>
          </a>
        </figure>

        <div className="card-body p-3">
          <h2 className="card-title text-2xl font-bold mb-3 leading-tight">
            The Countryside Steakhouse Enterprise Resource Planning Website
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-2">
            A card component has a figure, a body part, and inside body there
            are title and actions parts.
          </p>
          <div className="card-actions justify-end">
            <a
              href="https://www.facebook.com/CS.Silang/"
              onClick={handleVisit}
              className="inline-block px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
            >
              Visit
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
