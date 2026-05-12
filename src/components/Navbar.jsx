import React, { useState, useEffect } from "react";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "./Home" },
    { name: "Rental Cars", href: "./Cars" },
    { name: "Contact", href: "./Contact" },
    { name: "About", href: "./About" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-8 
      ${
        isScrolled
          ? "py-3 bg-opacity-80 backdrop-blur-md shadow-lg border-b border-white/10"
          : "py-6 bg-transparent"
      } bg-[--secondary-color]`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Logo with Dynamic Scaling */}
        <div className="group">
          <a
            href="./Home"
            className="flex flex-col leading-none tracking-tighter"
          >
            <span className="text-[--primary-accent] font-black text-4xl transition-transform duration-300 group-hover:scale-105">
              PRIME
            </span>
            <span className="text-[--text-color] font-bold text-sm tracking-[0.3em] self-end -mt-1 opacity-80">
              DRIVE
            </span>
          </a>
        </div>

        <div className="hidden md:flex gap-8 items-center text-[--text-color]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative font-medium text-sm uppercase tracking-widest hover:text-[--primary-accent] transition-colors duration-300 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[--primary-accent] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          <button className="ml-4 px-6 py-2 border-2 border-[--primary-accent] text-[--primary-accent] font-bold rounded-full hover:bg-[--primary-accent] hover:text-white transition-all duration-300 transform hover:-translate-y-1">
            BOOK NOW
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
