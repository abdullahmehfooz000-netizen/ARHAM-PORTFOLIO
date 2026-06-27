import { motion } from "framer-motion";
import { HiExternalLink, HiCode } from "react-icons/hi";

import homeImg from "../../assets/projects/home.png";
import collectionsImg from "../../assets/projects/collections.png";
import contactImg from "../../assets/projects/contact.png";
import faqImg from "../../assets/projects/faq.png";
import trackingImg from "../../assets/projects/tracking.png";
import aboutImg from "../../assets/projects/about.png";

const project = {
  title: "SHOPIFY E-COMMERCE STORE DEVELOPMENT",
  description:
    "A HIGH-CONVERTING SHOPIFY STORE BUILT WITH MODERN UI/UX, CUSTOM LIQUID SECTIONS, PRODUCT OPTIMIZATION, AND FULLY RESPONSIVE DESIGN FOR BETTER SALES CONVERSION.",
  images: [
    homeImg,
    collectionsImg,
    aboutImg,
    contactImg,
    faqImg,
    trackingImg,
  ],
  tech: ["SHOPIFY", "LIQUID", "UI/UX DESIGN", "CONVERSION OPTIMIZATION"],
  live: "#",
  github: "#",
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 bg-[#030712] overflow-hidden"
    >

      {/* BACKGROUND */}
      <div className="absolute -top-32 left-0 h-[300px] md:h-[400px] w-[300px] md:w-[400px] bg-blue-600/20 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[350px] md:h-[450px] w-[350px] md:w-[450px] bg-cyan-500/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 md:px-5 py-2 text-xs md:text-sm text-blue-300 uppercase">
            <HiCode />
            PROJECT
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase">
            FEATURED{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              WORK
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm md:text-base text-slate-400 leading-7 md:leading-8">
            A REAL-WORLD SHOPIFY E-COMMERCE PROJECT WITH MULTI-PAGE STORE DESIGN,
            PRODUCT OPTIMIZATION, AND HIGH-CONVERSION UI/UX.
          </p>
        </motion.div>

        {/* PROJECT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-20 group relative rounded-2xl md:rounded-3xl border border-white/10 bg-white/5 overflow-hidden backdrop-blur-xl hover:border-blue-500/30 transition"
        >

          {/* MAIN THUMBNAIL */}
          <div className="h-52 sm:h-64 md:h-72 w-full overflow-hidden">
            <img
              src={homeImg}
              alt="Shopify Store Thumbnail"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
          </div>

          {/* IMAGE GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 sm:p-4">

            {project.images.map((img, i) => (
              <div
                key={i}
                className="h-24 sm:h-28 md:h-32 overflow-hidden rounded-lg md:rounded-xl border border-white/10"
              >
                <img
                  src={img}
                  alt={`project-${i}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            ))}

          </div>

          {/* CONTENT */}
          <div className="p-4 sm:p-6">

            <h3 className="text-xl md:text-2xl font-bold text-white uppercase">
              {project.title}
            </h3>

            <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-6 md:leading-7">
              {project.description}
            </p>

            {/* TECH STACK */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] sm:text-xs text-slate-300 uppercase"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:gap-6">

              <a
                href={project.live}
                className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
              >
                LIVE DEMO
                <HiExternalLink />
              </a>

              <a
                href={project.github}
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
              >
                CODE
                <HiCode />
              </a>

            </div>

          </div>

          {/* HOVER GLOW */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-t from-blue-600/10 to-transparent" />

        </motion.div>

      </div>
    </section>
  );
}