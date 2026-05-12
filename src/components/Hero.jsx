import React from "react";

function Hero() {
  return (
    <section className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-[--primary-color]">
      {/* Dynamic Background: Replace the URL with a high-res shot of a sleek car */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] hover:scale-110"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2070')`,
        }}
      >
        {/* Dark overlay for text readability & "Sexy" mood */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[--primary-color]"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl px-6 flex flex-col items-center text-center">
        {/* Small "Kicker" text */}
        <span className="text-[--primary-accent] font-bold tracking-[0.5em] uppercase mb-4 animate-fade-in">
          Premium Car Rentals
        </span>

        {/* The Main Hook */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight tracking-tight">
          DRIVE THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[--primary-accent] to-white">
            EXTRAORDINARY
          </span>
        </h1>

        {/* Subtext with better width for readability */}
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
          From luxury sedans to high-performance supercars. Your journey
          deserves the pinnacle of automotive engineering.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="./Cars">
            <button className="group relative bg-[--primary-accent] text-white font-black py-5 px-10 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(var(--primary-accent-rgb),0.5)] overflow-hidden">
              <span className="relative z-10 uppercase tracking-wider">
                Explore Fleet
              </span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
            </button>
          </a>

          <button className="py-5 px-10 rounded-xl border border-white/30 text-white font-bold hover:bg-white/10 transition-all">
            Learn More
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[--primary-color] to-transparent"></div>
    </section>
  );
}

export default Hero;
