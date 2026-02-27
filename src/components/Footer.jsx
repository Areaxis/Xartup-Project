import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-blue-400 to-blue-600 border-t mt-auto py-6 px-4 sm:px-8">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">

        {/* LEFT */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Khriesezo Peseyie
          </h2>

          <p className="text-gray-900 text-sm break-words">
            addipeseyie28@gmail.com | +91 7640908073
          </p>
        </div>

        {/* RIGHT ICONS */}
        <div className="flex items-center justify-center gap-5 text-xl text-gray-900">

          <a
            href="https://wa.me/917640908073"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-white hover:text-green-600 transition"
          >
            <FaWhatsapp />
          </a>

          <a
            href="https://www.linkedin.com/in/khriesezo-peseyie"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-white hover:text-blue-600 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/Areaxis"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-white hover:text-black transition"
          >
            <FaGithub />
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;