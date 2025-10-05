import { Linkedin, Instagram, Github, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/eldrin-johnson",
      Icon: Linkedin,
      label: "LinkedIn",
      color: "from-blue-500 to-blue-400",
    },
    {
      href: "https://www.instagram.com/_e_ldrin/",
      Icon: Instagram,
      label: "Instagram",
      color: "from-pink-500 to-yellow-400",
    },
    {
      href: "https://github.com/ELDRIN23",
      Icon: Github,
      label: "GitHub",
      color: "from-gray-700 to-gray-500",
    },
    {
      href: "mailto:eldrin@example.com",
      Icon: Mail,
      label: "Email",
      color: "from-green-500 to-green-400",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4 py-12">
      <div className="w-full max-w-4xl bg-gray-800/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 sm:p-12 text-center border border-gray-700/50">
        
        {/* Header */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
          Connect with Me
        </h1>
        <p className="text-gray-300 text-lg sm:text-xl mb-10">
          I’m always open to exciting projects, collaborations, or just a friendly chat.  
          Reach me through any platform below.
        </p>

        {/* Social Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 mb-10">
          {socialLinks.map(({ href, Icon, label, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-gradient-to-r ${color} shadow-lg hover:scale-105 transition-transform duration-300`}
            >
              <Icon size={32} className="text-white" />
              <span className="text-white font-semibold">{label}</span>
            </a>
          ))}
        </div>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/9061014915"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition-all duration-300 mb-6"
        >
          Message Me on WhatsApp
        </a>

        {/* Back to Home Button */}
        <button
          onClick={() => navigate("/")}
          className="block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
