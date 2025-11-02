"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = ["Home", "About", "Project","Skill", "Contact"];

  const handleClick = (section) => {
    setActive(section);
    setMenuOpen(false); // close menu on click (mobile)
  };

  return (
    <nav className="w-full bg-[#141414] fixed top-0 left-0 z-50 py-2">
      <div className="max-w-6xl mx-auto  flex justify-between items-center h-16 px-4">
        {/* Logo */}
        <div className="text-white text-2xl font-bold">FASAL</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex justify-center gap-12">
          {sections.map((section) => (
            <li key={section} className="relative">
              <a
                href={`#${section}`}
                onClick={() => handleClick(section)}
                className={`capitalize transition-all pb-2
                  ${active === section
                    ? "text-blue-500 font-semibold border-b-2 border-blue-500"
                    : "text-white hover:text-gray-300"
                  }
                `}
              >
                {section}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col items-start px-6 gap-6 py-6 bg-[#1a1a1a]  shadow-lg">
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                onClick={() => handleClick(section)}
                className={`capitalize transition-all pb-2
                  ${active === section
                    ? "text-blue-500 font-semibold border-b-2 border-blue-500"
                    : "text-white hover:text-blue-500 scale-150"
                  }
                `}
              >
                {section}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
