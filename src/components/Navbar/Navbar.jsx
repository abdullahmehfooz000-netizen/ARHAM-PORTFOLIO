import { useEffect, useState } from "react";
import { HiOutlineArrowRight, HiMenu, HiX } from "react-icons/hi";

import resumeFile from "../../assets/images/resume.pdf";

const links = [
  "HOME",
  "ABOUT",
  "EDUCATION",
  "EXPERIENCE",
  "SKILLS",
  "SERVICES",
  "PROJECTS",
  "CONTACT",
];

export default function Navbar() {
  const [scroll, setScroll] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        scroll ? "py-2" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* NAV CONTAINER */}
        <div
          className={`flex items-center justify-between rounded-full border backdrop-blur-xl transition-all duration-500 ${
            scroll
              ? "border-blue-500/20 bg-[#081120]/90 shadow-2xl px-4 sm:px-6 py-3"
              : "border-white/10 bg-white/5 px-4 sm:px-6 py-4"
          }`}
        >

          {/* LOGO */}
          <a
            href="#home"
            className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight"
          >
            <span className="text-white">ARHAM</span>
            <span className="text-blue-500">.</span>
          </a>

          {/* DESKTOP LINKS */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative text-sm font-medium text-slate-300 hover:text-blue-400 transition after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-blue-500 after:transition-all hover:after:w-full"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* DESKTOP RESUME */}
          <a
            href={resumeFile}
            download="SARDAR_ARHAM_ALI_RESUME.pdf"
            className="hidden md:flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 font-semibold text-white transition hover:scale-105 hover:bg-blue-500"
          >
            RESUME
            <HiOutlineArrowRight size={18} />
          </a>

          {/* MOBILE BUTTON */}
          <button
            className="lg:hidden text-white text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenu />}
          </button>

        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="lg:hidden mt-3 rounded-2xl bg-black/95 border border-white/10 backdrop-blur-xl p-5 flex flex-col gap-4 animate-fade-in">

            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-blue-400 text-sm font-medium transition"
              >
                {item}
              </a>
            ))}

            {/* MOBILE RESUME */}
            <a
              href={resumeFile}
              download="SARDAR_ARHAM_ALI_RESUME.pdf"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white"
            >
              RESUME
              <HiOutlineArrowRight size={18} />
            </a>

          </div>
        )}

      </div>
    </header>
  );
}