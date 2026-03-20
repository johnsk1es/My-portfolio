import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <section className="mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10 px-6 md:px-16 py-12 bg-white dark:bg-gray-900 text-black dark:text-white">
      {/* Logo + Text */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <svg
          className="w-[160px] md:w-[200px] h-auto"
          viewBox="0 0 360 150"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4FC3F7" />
              <stop offset="100%" stopColor="#0288D1" />
            </linearGradient>

            <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2c2c2c" />
              <stop offset="100%" stopColor="#555" />
            </linearGradient>
          </defs>

          <circle cx="25" cy="25" r="16" fill="url(#blueGrad)" />

          <text
            x="60"
            y="80"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="70"
            fontWeight="600"
            fill="url(#textGrad)"
          >
            Jm.P
          </text>

          <text
            x="180"
            y="130"
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="18"
            fontWeight="600"
            fill="#333"
          >
            Connect with me on social media!
          </text>
        </svg>
      </div>

      {/* Social Media */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <h2 className="text-xl md:text-2xl font-bold mb-4">My Social Media</h2>

        <div className="flex gap-4">
          <a
            href="#"
            className="text-3xl md:text-4xl text-blue-600 hover:text-blue-800"
          >
            <FaFacebook />
          </a>
          <a
            href="#"
            className="text-3xl md:text-4xl text-blue-400 hover:text-blue-600"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="text-3xl md:text-4xl text-pink-500 hover:text-pink-700"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </section>
  );
}
