import Swal from "sweetalert2";
import { motion } from "framer-motion";
export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form[0].value;

    if (!name) {
      Swal.fire("Error", "Please enter your name", "error");
      return;
    }

    Swal.fire("Message Sent!", "Your message has been submitted.", "success");
  };
  return (
    <section className="mx-auto min-h-screen px-6 flex flex-col items-center justify-center bg-[#9CD5FF]">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-6"
      >
        <h2 className="text-3xl font-bold text-center mb-3 text-black dark:text-white">
          Contact Me
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-3 text-center">
          Feel free to reach out to me using the form below!
        </p>
      </motion.div>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row gap-6 justify-center bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg"
      >
        <form
          onSubmit={handleSubmit}
          action=""
          method="post"
          className="flex flex-col gap-4 w-full"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border-2 border-gray-300 rounded-md  focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Subject"
              className="border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Your Phone"
              className="border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col gap-4">
            <textarea
              type="textfield"
              rows="5"
              cols="40"
              placeholder="Your Message"
              className="border-2 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>
          <input
            type="submit"
            value="Send Message"
            className="inline-block px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition cursor-pointer hover:shadow-lg"
          />
        </form>
      </motion.div>
    </section>
  );
}
