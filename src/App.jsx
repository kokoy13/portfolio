import heroMovie from "./assets/hero.mp4";
import Navbar from "./components/Navbar";
import Adventure from "./components/Adventure";
import Power from "./components/Power";
import Artifacts from "./components/Artifacts";

function App() {
  return (
    <div className="relative w-full h-[600px]">
      <Navbar />

      {/* Video Background */}
      <video
        className="fixed inset-0 w-full h-full object-cover"
        src={heroMovie}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay dan Vignette */}
      <div className="fixed inset-0 bg-black/80"></div>
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.65) 100%)",
          backdropFilter: "blur(2px)",
        }}
      ></div>

      {/* Cahaya tengah atas */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00d492]/20 blur-3xl rounded-full mix-blend-screen"></div>

      {/* ✨ Magical Star Particles */}
      <div className="fixed inset-0 overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[1px] h-[1px] bg-white/90 rotate-45 animate-twinkle-glow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
              opacity: 0.8,
              boxShadow: "0 0 6px 1px rgba(255,255,255,0.6)",
              transform: `scale(${0.5 + Math.random() * 0.8}) rotate(45deg)`,
            }}
          ></div>
        ))}
      </div>

      {/* Konten utama */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <h1 className="text-5xl font-bold mb-4">
          We Learn Not for School <br />
          <span className="text-emerald-400 italic">But for Life</span>
        </h1>
        <p className="max-w-lg text-gray-300 mb-8">
          I’m Andika Firansyah, a Software Engineer who sees learning as a lifelong journey.
        </p>
        <button onClick={() => window.location.href = '#journey'}
          className="px-8 py-3 rounded-full bg-black text-white font-semibold text-lg shadow-[0_0_25px_rgba(0,255,170,0.6)] 
                    transition-all duration-300 ease-out hover:scale-105 cursor-pointer"
        >
          Get in Touch
        </button>
      </div>

      <Adventure />
      <Power></Power>
      <Artifacts></Artifacts>
    </div>
  );
}

export default App;
