import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Brand */}
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide">
            Kokoy
          </h1>
        </div>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
          <a
            href="#journey"
            className="hover:text-[#00d492] transition-colors duration-300"
          >
            Journey
          </a>
          <a
            href="#power"
            className="hover:text-[#00d492] transition-colors duration-300"
          >
            Power
          </a>
          <a
            href="#artifacts"
            className="hover:text-[#00d492] transition-colors duration-300"
          >
            Artifacts
          </a>
          <a
            href="#contact"
            className="hover:text-[#00d492] transition-colors duration-300"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 hover:text-[#00d492] transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-950/95 border-t border-slate-800 px-6 py-4 space-y-4">
          {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-[#00d492] transition-colors duration-300"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
