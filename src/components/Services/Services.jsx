import { motion } from "framer-motion";
import {
  HiCode,
  HiShoppingCart,
  HiColorSwatch,
  HiChartBar,
  HiGlobe,
  HiChip,
} from "react-icons/hi";

const services = [
  {
    title: "SHOPIFY STORE DEVELOPMENT",
    icon: HiShoppingCart,
    color: "text-emerald-400",
    description:
      "Complete Shopify store setup with premium themes, product pages, collections, and conversion-focused design for high sales performance.",
  },
  {
    title: "SHOPIFY THEME CUSTOMIZATION",
    icon: HiCode,
    color: "text-blue-400",
    description:
      "Custom Shopify theme editing using Liquid, HTML, CSS, and JavaScript to match brand identity and improve store UI/UX.",
  },
  {
    title: "E-COMMERCE UI / UX DESIGN",
    icon: HiColorSwatch,
    color: "text-pink-400",
    description:
      "Modern, clean and high-converting e-commerce interfaces designed to improve user experience and boost sales conversions.",
  },
  {
    title: "PRODUCT PAGE OPTIMIZATION",
    icon: HiChartBar,
    color: "text-orange-400",
    description:
      "Optimizing Shopify product pages for better SEO, faster load speed, and improved customer purchasing experience.",
  },
  {
    title: "SHOPIFY STORE MANAGEMENT",
    icon: HiGlobe,
    color: "text-cyan-400",
    description:
      "Managing Shopify stores including product uploads, inventory updates, order tracking, and basic marketing setup.",
  },
  {
    title: "STORE PERFORMANCE OPTIMIZATION",
    icon: HiChip,
    color: "text-violet-400",
    description:
      "Improving Shopify store speed, mobile responsiveness, and overall performance for better Google ranking and user experience.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#030712] py-20 md:py-28"
    >
      {/* Background */}
      <div className="absolute left-0 top-0 h-64 w-64 md:h-72 md:w-72 rounded-full bg-blue-500/10 blur-[130px]" />
      <div className="absolute right-0 bottom-0 h-72 w-72 md:h-96 md:w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 sm:px-5 py-2 text-xs sm:text-sm text-blue-400 uppercase">
            SERVICES
          </span>

          <h2 className="mt-5 sm:mt-6 text-2xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            WHAT I OFFER AS A{" "}
            <span className="text-blue-400">SHOPIFY DEVELOPER</span>
          </h2>

          <p className="mx-auto mt-5 sm:mt-6 max-w-3xl text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-slate-400">
            I build and optimize Shopify stores with modern design,
            high performance, and conversion-focused development strategies.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="mt-14 sm:mt-16 md:mt-20 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl transition-all hover:border-blue-500"
              >
                {/* ICON */}
                <div className="inline-flex rounded-xl sm:rounded-2xl bg-white/5 p-4 sm:p-5">
                  <Icon
                    size={32}
                    className={`${service.color} transition-transform duration-300 group-hover:scale-110`}
                  />
                </div>

                {/* TITLE */}
                <h3 className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl font-bold text-white">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-7 text-slate-400">
                  {service.description}
                </p>

                {/* BUTTON */}
                <button className="mt-6 sm:mt-8 w-full sm:w-auto rounded-full border border-blue-500/20 bg-blue-500/10 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-blue-400 transition-all hover:bg-blue-500 hover:text-white">
                  LEARN MORE
                </button>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}