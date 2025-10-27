// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import circle from "../assets/img/circle.png";
import { useEffect } from "react";
import suarakan from "../assets/img/suarakan.png";
import trans from "../assets/img/trans.png";
import kpk from "../assets/img/kpk.png";
import samasta from "../assets/img/samasta.png";
import mikobot from "../assets/img/mikobot.png";
import blog from "../assets/img/blog.png";



export default function Artifacts() {
    useEffect(() => {
            // Efek bintang kecil di background
            const container = document.getElementById("magic-like");
            if (!container) return;
        
            for (let i = 0; i < 40; i++) {
              const star = document.createElement("div");
              star.className = "magic-like";
              star.style.top = `${Math.random() * 100}%`;
              star.style.left = `${Math.random() * 100}%`;
              star.style.animationDelay = `${Math.random() * 3}s`;
              container.appendChild(star);
            }
          }, []);
  const projects = [
    {
      name: "Suarakan",
      image: suarakan,
      desc: "a platform for voicing aspirations or petitions submitted by all Indonesian citizens in the effort to build a better Indonesia",
      aura: "emerald",
      link: ""
    },
    {
      name: "Transmanagemnt App",
      image: trans,
      desc: "Manage customer payments order service and monitoring network for Internet Service Provider (ISP) companies.",
      aura: "cyan",
      link: ""
    },
    {
      name: "Crusscure",
      image: kpk,
      desc: "global communication forum that facilitates the sharing of health-related information.",
      aura: "violet",
      link: ""
    },
    {
      name: "Pesona Cirebon Regency",
      image: samasta,
      desc: "Landing page for the flagship housing project from Perum Perumnas, the only State-Owned Enterprise (BUMN) developer in Cirebon.",
      aura: "amber",
      link: "https://perumnascirebon.com/"
    },
    {
      name: "Mikobot",
      image: mikobot,
      desc: "Configuration your Mikrotik router easily with AI Chatbot and Automation.",
      aura: "amber",
      link: ""
    },
    {
      name: "IKokoyNotes",
      image: blog,
      desc: "Personal blog and notes site to share knowledge about programming and technology.",
      aura: "amber",
      link: ""
    },
  ];

  return (
    <section
      id="artifacts"
      className="relative min-h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at center, #0f0e0e 0%, #090909 90%)",
      }}
    >
      <div id="magic-like" className="absolute inset-0 pointer-events-none"></div>
    

      {/* Magical Background Mist */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,200,0.08)_0%,transparent_70%)] animate-pulse"></div>

      {/* Section Title */}
      <div className="text-center pt-20 pb-10 relative z-10">
        <h2 className="text-5xl text-emerald-500 drop-shadow-[0_0_30px_rgba(0,255,200,0.4)]">
          Explore the Artifacts
        </h2>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg italic">
          “Each artifact tells the story of code and sorcery combined.”
        </p>
      </div>

      {/* Project Grid */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 px-8 pb-32 z-10">
        {projects.map((proj, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 60 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="relative group flex flex-col items-center mb-8"
          >
            {/* Magical rotating glyph + aura mist */}
            <div className="absolute -bottom-14 w-60 h-60 flex items-center justify-center">
              {/* Aura mist */}
              <div
                className={`absolute inset-0 aura-mist aura-${proj.aura}`}
              />

              {/* Magic glyph circle */}
              <img
                src={circle}
                alt="Magic Glyph"
                className="absolute inset-0 w-full h-full opacity-70 mix-blend-screen animate-spin-slow"
              />

              {/* Soft glow layer */}
              <div className="absolute inset-0 bg-emerald-400/10 blur-3xl rounded-full"></div>
            </div>

            {/* Floating project card */}
            <a href={proj.link} target="_blank" className="relative rounded-3xl overflow-hidden border border-emerald-400/30 shadow-[0_0_40px_rgba(0,255,150,0.2)] transform rotate-[-2deg] group-hover:rotate-0 transition-all duration-700">
              <img
                src={proj.image}
                alt={proj.name}
                className="w-full h-64 object-cover opacity-90 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-90 transition-all duration-500"></div>

              {/* Info */}
              <div className="absolute bottom-0 p-6 text-center">
                <h3 className="text-xl font-semibold text-white text-shadow-emerald-500 mb-2">
                  {proj.name}
                </h3>
                <p className="text-sm text-slate-300">{proj.desc}</p>
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
