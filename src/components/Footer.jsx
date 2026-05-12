import React from "react";
import { Instagram, Twitter, Facebook, Mail, Phone } from "lucide-react"; // Optional: install lucide-react

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[--secondary-color] text-[--text-color] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-4">
              <span className="text-[--primary-accent] font-black text-2xl tracking-tighter">
                PRIME
              </span>
              <span className="text-sm font-bold tracking-[0.3em] opacity-80 -mt-1">
                DRIVE
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Redefining the road with premium vehicles and unparalleled service
              since 2023.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-white/5 rounded-full hover:bg-[--primary-accent] hover:text-white transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-white/5 rounded-full hover:bg-[--primary-accent] hover:text-white transition-all duration-300"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-white/5 rounded-full hover:bg-[--primary-accent] hover:text-white transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-[--primary-accent]">
              Navigation
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="./Home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="./Cars" className="hover:text-white transition-colors">
                  Fleet Selection
                </a>
              </li>
              <li>
                <a
                  href="./About"
                  className="hover:text-white transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="./Contact"
                  className="hover:text-white transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-[--primary-accent]">
              Contact
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[--primary-accent]" />
                <span>info@primedrive.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[--primary-accent]" />
                <span>+1 (555) 000-PRIME</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">
              Join the Club
            </h4>
            <div className="relative">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-[--primary-accent] transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 px-3 bg-[--primary-accent] text-white text-xs font-bold rounded-md hover:brightness-110 transition-all">
                JOIN
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
          <p>© {currentYear} PrimeDrive. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
