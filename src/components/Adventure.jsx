
import { useEffect } from "react";
import journey from "../assets/img/journey1.jpg";
import journey6 from "../assets/img/journey6.jpg";
import journey3 from "../assets/img/journey3.jpg";
import journey4 from "../assets/img/journey4.jpg";
import journey5 from "../assets/img/journey5.jpg";


function Adventure() {
    useEffect(() => {
        // Efek bintang kecil di background
        const container = document.getElementById("magic-dust");
        if (!container) return;
    
        for (let i = 0; i < 40; i++) {
          const star = document.createElement("div");
          star.className = "magic-dust";
          star.style.top = `${Math.random() * 100}%`;
          star.style.left = `${Math.random() * 100}%`;
          star.style.animationDelay = `${Math.random() * 3}s`;
          container.appendChild(star);
        }
      }, []);
  return (
    <section
        id="journey"
      className="relative py-24 px-6 md:px-16 text-white overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at center, #0f0e0e 0%, #090909 90%)",
      }}
    >
      <div id="magic-dust" className="absolute inset-0 pointer-events-none"></div>
        
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Collage */}
        <div className="relative w-full h-[400px]">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-emerald-400/10 blur-3xl rounded-full"></div>

          {/* 5 Pecahan Gambar Tidak Simetris */}
          <div className="relative w-full h-full">
            <img
              src={journey5}
              alt="fragment1"
              className="absolute top-0 left-10 w-40 h-40 object-cover rounded-xl -rotate-6 border border-emerald-500/30 shadow-[0_0_20px_rgba(0,255,200,0.2)]"
            />
            <img
              src={journey}
              alt="fragment2"
              className="absolute top-10 right-4 w-48 h-48 object-cover rounded-2xl rotate-[5deg] border border-emerald-500/30 shadow-[0_0_25px_rgba(0,255,200,0.25)]"
            />
            <img
              src={journey3}
              alt="fragment3"
              className="absolute bottom-8 left-6 w-44 h-44 object-cover rounded-3xl rotate-[8deg] border border-emerald-500/30 shadow-[0_0_30px_rgba(0,255,200,0.25)]"
            />
            <img
              src={journey4}
              alt="fragment4"
              className="absolute bottom-0 right-12 w-36 h-36 object-cover rounded-xl rotate-[-4deg] border border-emerald-500/30 shadow-[0_0_20px_rgba(0,255,200,0.2)]"
            />
            <img
              src={journey6}
              alt="fragment5"
              className="absolute top-1/3 left-1/2 -translate-x-1/2 w-52 h-52 object-cover rounded-2xl rotate-[12deg] border border-emerald-500/30 shadow-[0_0_25px_rgba(0,255,200,0.3)]"
            />
          </div>
        </div>


        {/* Right Text */}
        <div>
          <h2 className="text-4xl md:text-5xl text-emerald-400 mb-6 drop-shadow-[0_0_15px_rgba(0,255,170,0.5)]">
            The Journey Begins
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I’m <span className="text-white font-semibold">Andika Firansyah</span>, a Software Engineer driven by curiosity and wonder. 
            My journey isn’t just about writing code — it’s about crafting digital spells that connect people, ideas, and technology.
          </p>
          <p className="text-gray-400 italic">
            In a world where knowledge is magic, I choose to keep learning — not for school, but for life.
          </p>
        </div>
      </div>

      {/* Bottom Soft Glow */}
      {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-emerald-400/10 blur-3xl rounded-full mix-blend-screen"></div> */}
    </section>
  );
}

export default Adventure;
