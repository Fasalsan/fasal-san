"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icons

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = ["Home", "About", "Project", "Skill", "Contact"];

  const handleClick = (section) => {
    setActive(section);
    setMenuOpen(false); // close menu on click (mobile)
  };

  return (
    <nav className="w-full bg-[#141414] fixed top-0 left-0 z-50 py-3 md:py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-14 md:h-16 px-4 md:px-6">
        {/* Logo */}
        <div className="text-white text-xl md:text-2xl font-bold">FASAL</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex justify-center gap-6 lg:gap-12">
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
          className="md:hidden text-white p-2 -mr-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
        <ul className="flex flex-col items-start px-6 gap-4 py-6 bg-[#1a1a1a] shadow-lg">
          {sections.map((section) => (
            <li key={section} className="w-full">
              <a
                href={`#${section}`}
                onClick={() => handleClick(section)}
                className={`capitalize transition-all block py-2 ${active === section
                    ? "text-blue-500 font-semibold border-b-2 border-blue-500"
                    : "text-white hover:text-blue-400"
                  }`}
              >
                {section}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
