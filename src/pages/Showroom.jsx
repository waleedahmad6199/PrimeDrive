import React, { useState } from "react";
import { Filter, Fuel, Gauge, Zap, ChevronRight } from "lucide-react";

const CARS = [
  {
    id: 1,
    name: "Porsche 911 GT3",
    type: "Sport",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
    stats: { hp: "502", topSpeed: "197mph", engine: "Gas" },
  },
  {
    id: 2,
    name: "Tesla Model S Plaid",
    type: "Electric",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800",
    stats: { hp: "1020", topSpeed: "200mph", engine: "Electric" },
  },
  {
    id: 3,
    name: "Range Rover Sport",
    type: "SUV",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=800",
    stats: { hp: "395", topSpeed: "140mph", engine: "Hybrid" },
  },
  // Add more car objects here...
];

function Catalogue() {
  const [filter, setFilter] = useState("All");

  return (
    <div className="min-h-screen bg-[--primary-color] pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Left Sidebar: Interactive Filters */}
        <aside className="lg:col-span-1 space-y-8">
          <div>
            <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
              The Fleet
            </h2>
            <div className="h-1 w-12 bg-[--primary-accent] mb-8"></div>

            <div className="space-y-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                Category
              </p>
              {["All", "Sport", "Electric", "SUV", "Luxury"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all ${
                    filter === cat
                      ? "bg-[--primary-accent] text-white shadow-lg shadow-[--primary-accent]/20"
                      : "bg-white/5 text-gray-400 hover:bg-white/10"
                  }`}
                >
                  <span className="font-semibold text-sm uppercase tracking-wider">
                    {cat}
                  </span>
                  <ChevronRight
                    size={14}
                    className={filter === cat ? "opacity-100" : "opacity-0"}
                  />
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Content: The Grid */}
        <main className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CARS.filter((c) => filter === "All" || c.type === filter).map(
              (car) => (
                <div
                  key={car.id}
                  className="group relative bg-[--secondary-color] rounded-3xl overflow-hidden border border-white/5 hover:border-[--primary-accent]/30 transition-all duration-500 shadow-2xl"
                >
                  {/* Car Image with Hover Zoom */}
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[--primary-accent] font-bold text-xs tracking-tighter">
                      NEW ARRIVAL
                    </div>
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Dark Gradient Overlay for text pop */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[--secondary-color] via-transparent to-transparent opacity-90"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <p className="text-[--primary-accent] text-xs font-bold uppercase tracking-[0.2em] mb-1">
                          {car.type}
                        </p>
                        <h3 className="text-2xl font-bold text-white tracking-tight">
                          {car.name}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black text-white">
                          ${car.price}
                        </span>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                          / Day
                        </p>
                      </div>
                    </div>

                    {/* Icon Specs: Dynamic layout */}
                    <div className="grid grid-cols-3 gap-4 py-6 border-y border-white/5 mb-6">
                      <div className="flex flex-col items-center gap-1">
                        <Zap
                          size={16}
                          className="text-gray-500 group-hover:text-[--primary-accent] transition-colors"
                        />
                        <span className="text-[10px] text-gray-400 font-bold uppercase">
                          {car.stats.hp} HP
                        </span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <Gauge
                          size={16}
                          className="text-gray-500 group-hover:text-[--primary-accent] transition-colors"
                        />
                        <span className="text-[10px] text-gray-400 font-bold uppercase">
                          {car.stats.topSpeed}
                        </span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <Fuel
                          size={16}
                          className="text-gray-500 group-hover:text-[--primary-accent] transition-colors"
                        />
                        <span className="text-[10px] text-gray-400 font-bold uppercase">
                          {car.stats.engine}
                        </span>
                      </div>
                    </div>

                    <button className="w-full py-4 bg-white/5 text-white font-black rounded-2xl hover:bg-[--primary-accent] transition-all duration-300 uppercase tracking-widest text-xs group-hover:shadow-[0_10px_20px_rgba(var(--primary-accent-rgb),0.2)]">
                      Reserve Experience
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Catalogue;
