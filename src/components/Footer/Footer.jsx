import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const socials = [
  {
    icon: FaGithub,
    link: "https://github.com/",
  },
  {
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/arham-ali-08598a3b4",
  },
  {
    icon: FaFacebook,
    link: "https://www.facebook.com/share/14ntnTmdNtX/",
  },
  {
    icon: FaInstagram,
    link: "https://www.instagram.com/arhxmali_9?igsh=MW1ybXMzcjRhd3ZzMQ==",
  },
  {
    icon: FaWhatsapp,
    link: "https://wa.me/923456495491",
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#030712] border-t border-white/10 overflow-hidden">

      {/* GLOW BACKGROUND */}
      <div className="absolute -top-20 left-0 h-[300px] w-[300px] bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 py-16">

        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-black text-white uppercase">
              SHOPIFY DEVELOPER | ARHAM ALI
            </h2>

            <p className="mt-2 text-slate-400 max-w-md">
              SHOPIFY DEVELOPER SPECIALIZING IN CUSTOM STORES, THEME CUSTOMIZATION,
              PRODUCT OPTIMIZATION, AND HIGH-CONVERTING E-COMMERCE SOLUTIONS.
            </p>
          </motion.div>

          {/* LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6 text-slate-400 text-sm uppercase"
          >
            <a href="#home" className="hover:text-blue-400 transition">
              HOME
            </a>
            <a href="#about" className="hover:text-blue-400 transition">
              ABOUT
            </a>
            <a href="#skills" className="hover:text-blue-400 transition">
              SKILLS
            </a>
            <a href="#projects" className="hover:text-blue-400 transition">
              PROJECTS
            </a>
            <a href="#contact" className="hover:text-blue-400 transition">
              CONTACT
            </a>
          </motion.div>

          {/* SOCIALS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex gap-4 flex-wrap justify-center"
          >
            {socials.map((item, index) => {
              const Icon = item.icon;

              return (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 bg-white/5 p-3 text-white backdrop-blur-xl hover:border-blue-500 hover:text-blue-400 hover:-translate-y-1 transition"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* DIVIDER */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 uppercase text-center">

          <p>
            © {new Date().getFullYear()} SHOPIFY DEVELOPER | ARHAM ALI. ALL RIGHTS RESERVED.
          </p>

        
        </div>
      </div>

      {/* BOTTOM GLOW LINE */}
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 opacity-60" />
    </footer>
  );
}