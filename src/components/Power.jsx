import { useEffect } from "react";
import {
  FaReact,
  FaNodeJs,
  FaLaravel,
  FaLinux,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiFigma,
  SiExpress,
  SiMysql,
  SiFlutter,
} from "react-icons/si";
import { SiLivewire } from "react-icons/si";

function PowerSection() {
  useEffect(() => {
    // Efek bintang kecil di background
    const container = document.getElementById("magic-start");
    if (!container) return;

    for (let i = 0; i < 40; i++) {
      const star = document.createElement("div");
      star.className = "magic-start";
      star.style.top = `${Math.random() * 100}%`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 3}s`;
      container.appendChild(star);
    }
  }, []);

  const skills = [
  { icon: <FaReact size={40}/>, color: "#61DAFB", name: "React" },
  { icon: <FaNodeJs size={40}/>, color: "#3C873A", name: "Node.js" },
  { icon: <FaLaravel size={40}/>, color: "#FF2D20", name: "Laravel" },
  { icon: <SiTailwindcss size={40}/>, color: "#38BDF8", name: "Tailwind" },
  { icon: <SiExpress size={40}/>, color: "#FFFFFF", name: "Express" },
  { icon: <SiLivewire size={40}/>, color: "#FB70A9", name: "Livewire" },
  { icon: <SiMysql size={40}/>, color: "#4479A1", name: "MySQL" },
  { icon: <SiFigma size={40}/>, color: "#F24E1E", name: "Figma" },
  { icon: <FaLinux size={40}/>, color: "#FCC624", name: "Linux" },
  { icon: <SiFlutter size={40}/>, color: "#02569B", name: "Flutter" },
];

  return (
    <section
      className="relative pb-32 py-16 text-white overflow-hidden" id="power"
      style={{
        background:
          "radial-gradient(circle at center, #0a0a0a 0%, #0b0b0b 100%)",
      }}
    >
      {/* Magic Dust (bintang kecil) */}
      <div id="magic-start" className="absolute inset-0 pointer-events-none"></div>

      {/* Title */}
      <div className="relative z-10 text-center mb-20">
        <h2 className="text-5xl md:text-6xl text-emerald-400 drop-shadow-[0_0_25px_rgba(0,255,170,0.6)]">
          The Source of Power
        </h2>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
          Every technology I master becomes an orb of energy — orbiting around the relic of creation that fuels my journey.
        </p>
      </div>

      {/* Central Core (pusaka teknologi) */}
      <div className="relative flex items-center justify-center h-[500px]">
        <div className="absolute w-[180px] h-[180px] bg-linear-to-br from-emerald-500 to-teal-400 rounded-full blur-2xl opacity-40 animate-pulse"></div>
        <div className="relative w-40 h-40 rounded-full overflow-hidden flex items-center justify-center shadow-[0_0_40px_rgba(0,255,150,0.5)]">
  {/* Permukaan dasar bulan */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#e5e5e5_0%,#bfbfbf_40%,#777_80%,#222_100%)]" />

  {/* Layer tekstur kasar & kawah acak */}
  <div className="absolute inset-0 opacity-70 mix-blend-overlay bg-[radial-gradient(circle_at_25%_40%,rgba(0,0,0,0.4)_0%,transparent_25%),radial-gradient(circle_at_70%_55%,rgba(0,0,0,0.5)_0%,transparent_30%),radial-gradient(circle_at_50%_80%,rgba(0,0,0,0.35)_0%,transparent_22%),radial-gradient(circle_at_35%_60%,rgba(0,0,0,0.4)_0%,transparent_28%),radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.1)_0%,transparent_35%),radial-gradient(circle_at_45%_45%,rgba(255,255,255,0.08)_0%,transparent_30%)] blur-[1px]" />

  {/* Layer noise granular (tekstur permukaan kasar) */}
  <div className="absolute inset-0 opacity-30 mix-blend-multiply bg-[repeating-radial-gradient(circle,rgba(0,0,0,0.15)_0,rgba(0,0,0,0.15)_1px,transparent_2px)] blur-[2px]" />

  {/* Bayangan sisi kanan (efek bola 3D) */}
  <div className="absolute inset-0 rounded-full shadow-[inset_-40px_-40px_80px_rgba(0,0,0,0.8)] pointer-events-none" />

  {/* Cahaya highlight di sisi kiri atas */}
  <div className="absolute inset-0 rounded-full shadow-[inset_30px_30px_60px_rgba(255,255,255,0.2)] pointer-events-none" />

  {/* Aura luar berdenyut lembut */}
  <div className="absolute inset-0 rounded-full blur-[25px] bg-emerald-400/30 animate-pulse-slow pointer-events-none" />
</div>

        {/* Orbiting Skill Orbs */}
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`absolute w-20 h-20 flex items-center justify-center rounded-full text-sm font-semibold text-white orbit`}
            style={{
              color: skill.color,
              animationDelay: `${index * 1.2}s`,
            }}
          >
            <div
              className="absolute inset-0 rounded-full blur-md opacity-70"
              style={{
                background: `radial-gradient(circle at center, ${skill.color}, transparent 70%)`,
              }}
            ></div>
            <span className="relative z-10">{skill.icon}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PowerSection;
