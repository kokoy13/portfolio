// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import circle from "../assets/img/circle.png";
import { useMemo } from "react";
import suarakan from "../assets/img/suarakan.png";
import trans from "../assets/img/trans.png";
import kpk from "../assets/img/kpk.png";
import samasta from "../assets/img/samasta.png";
import mikobot from "../assets/img/mikobot.png";
import blog from "../assets/img/blog.png";

export default function Artifacts() {
  // Gunakan useMemo agar projects tidak membuat ulang setiap render
  const projects = useMemo(
    () => [
      {
        name: "Suarakan",
        image: suarakan,
        desc: "A platform for voicing aspirations or petitions submitted by all Indonesian citizens in the effort to build a better Indonesia.",
        aura: "emerald",
        link: "",
      },
      {
        name: "Transmanagemnt App",
        image: trans,
        desc: "Manage customer payments, service orders, and network monitoring for ISP companies.",
        aura: "cyan",
        link: "",
      },
      {
        name: "Crusscure",
        image: kpk,
        desc: "Global communication forum that facilitates sharing of health-related information.",
        aura: "violet",
        link: "",
      },
      {
        name: "Pesona Cirebon Regency",
        image: samasta,
        desc: "Landing page for the flagship housing project from Perum Perumnas, the only SOE developer in Cirebon.",
        aura: "amber",
        link: "https://perumnascirebon.com/",
      },
      {
        name: "Mikobot",
        image: mikobot,
        desc: "Configure your Mikrotik router easily with AI Chatbot and Automation.",
        aura: "amber",
        link: "",
      },
      {
        name: "IKokoyNotes",
        image: blog,
        desc: "Personal blog and notes site to share knowledge about programming and technology.",
        aura: "amber",
        link: "",
      },
    ],
    []
  );

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 40 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="artifacts"
      className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_center,#0f0e0e_0%,#090909_90%)]"
    >
      {/* Gunakan CSS background bintang, bukan div DOM */}
      <div className="absolute inset-0 bg-[url('/star-bg.svg')] bg-repeat opacity-30 animate-[pulse_10s_infinite]" />

      {/* Magical mist layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.05)_0%,transparent_70%)] animate-pulse" />

      <div className="text-center pt-20 pb-10 relative z-10">
        <h2 className="text-5xl text-emerald-500 drop-shadow-[0_0_30px_rgba(0,255,200,0.4)]">
          Explore the Artifacts
        </h2>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg italic">
          “Each artifact tells the story of code and sorcery combined.”
        </p>
      </div>

      {/* Grid container with variants */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 px-8 pb-32 z-10"
      >
        {projects.map((proj, i) => (
          <motion.a
            key={i}
            href={proj.link}
            target="_blank"
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            className="relative group flex flex-col items-center rounded-3xl overflow-hidden border border-emerald-400/30 shadow-[0_0_40px_rgba(0,255,150,0.15)] transition-all duration-500"
          >
            {/* Glyph aura */}
            <div className="absolute -bottom-14 w-60 h-60 flex items-center justify-center pointer-events-none">
              <div className={`absolute inset-0 aura-mist aura-${proj.aura}`} />
              <img
                src={circle}
                alt="Magic Glyph"
                className="absolute inset-0 w-full h-full opacity-70 mix-blend-screen animate-spin-slow"
                loading="lazy"
              />
            </div>

            <img
              src={proj.image}
              alt={proj.name}
              className="w-full h-64 object-cover opacity-90 group-hover:opacity-100 transition-all duration-500"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-90 transition-all duration-500"></div>

            <div className="absolute bottom-0 p-6 text-center">
              <h3 className="text-xl font-semibold text-white mb-2">{proj.name}</h3>
              <p className="text-sm text-slate-300">{proj.desc}</p>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
