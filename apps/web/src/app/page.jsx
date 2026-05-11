"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "motion/react";
import {
  ChevronRight,
  Search,
  Star,
  Award,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";

const BRANDS = [
  {
    name: "Ferrari",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d1/Ferrari-Logo.svg/800px-Ferrari-Logo.svg.png",
  },
  {
    name: "Lamborghini",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/df/Lamborghini_Logo.svg/800px-Lamborghini_Logo.svg.png",
  },
  {
    name: "Bugatti",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Bugatti_logo.svg/2560px-Bugatti_logo.svg.png",
  },
  {
    name: "Porsche",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/df/Porsche_logo.svg/1200px-Porsche_logo.svg.png",
  },
  {
    name: "Rolls-Royce",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4b/Rolls-Royce_Motor_Cars_logo.svg/1200px-Rolls-Royce_Motor_Cars_logo.svg.png",
  },
];

const TESTIMONIALS = [
  {
    name: "Julian Vance",
    text: "The acquisition of my SF90 was handled with absolute discretion and professionalism. Truly the gold standard.",
    company: "Private Collector",
  },
  {
    name: "Sarah Thorne",
    text: "KARABA understands that these aren't just cars; they are works of art. Exceptional service.",
    company: "Venture Capitalist",
  },
  {
    name: "Marcus Rossi",
    text: "A seamless experience from the first inquiry to the delivery of my Aventador. Unmatched expertise.",
    company: "Entrepreneur",
  },
];

export default function HomePage() {
  const { data: featuredCars = [] } = useQuery({
    queryKey: ["cars", "featured"],
    queryFn: async () => {
      const response = await fetch("/api/cars?featured=true");
      if (!response.ok) throw new Error("Failed to fetch featured cars");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Luxury Car"
            className="w-full h-full object-cover brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mt-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-500 text-xs font-bold uppercase tracking-[0.5em] mb-6"
          >
            The Ultimate Automotive Experience
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-10 leading-tight text-white"
          >
            DISCOVER <br />
            LUXURY VEHICLES
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6"
          >
            <a
              href="/inventory"
              className="px-10 py-5 bg-red-600 text-white font-bold uppercase tracking-widest text-xs hover:bg-red-700 transition-colors flex items-center group"
            >
              Explore Collection
              <ChevronRight
                className="ml-2 group-hover:translate-x-1 transition-transform"
                size={16}
              />
            </a>
            <a
              href="/contact"
              className="px-10 py-5 border-2 border-white/30 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 hover:border-white/50 transition-all"
            >
              Private Consultation
            </a>
          </motion.div>
        </div>

        {/* Hero Bottom Search Bar */}
        <div className="absolute bottom-10 left-0 right-0 z-20 px-6 hidden md:block">
          <div className="max-w-5xl mx-auto bg-black/60 backdrop-blur-xl border border-white/20 p-2 flex items-center">
            <div className="flex-1 grid grid-cols-3 gap-1">
              <select className="bg-transparent text-white text-xs uppercase font-bold tracking-widest p-4 outline-none hover:bg-white/5 transition-colors cursor-pointer border-r border-white/10">
                <option value="">Brand</option>
                <option value="Ferrari">Ferrari</option>
                <option value="Lamborghini">Lamborghini</option>
                <option value="Bugatti">Bugatti</option>
              </select>
              <select className="bg-transparent text-white text-xs uppercase font-bold tracking-widest p-4 outline-none hover:bg-white/5 transition-colors cursor-pointer border-r border-white/10">
                <option value="">Year</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
              <select className="bg-transparent text-white text-xs uppercase font-bold tracking-widest p-4 outline-none hover:bg-white/5 transition-colors cursor-pointer">
                <option value="">Price Range</option>
                <option value="100000-500000">$100k - $500k</option>
                <option value="500000-1000000">$500k - $1M</option>
                <option value="1000000+">$1M+</option>
              </select>
            </div>
            <a
              href="/inventory"
              className="bg-red-600 text-white p-4 px-8 hover:bg-red-700 transition-colors"
            >
              <Search size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Brand Logos */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {BRANDS.map((brand) => (
              <img
                key={brand.name}
                src={brand.logo}
                alt={brand.name}
                className="h-8 md:h-12 w-auto object-contain hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
                Curated Excellence
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase italic text-white">
                The <span className="text-red-600">Exclusive</span> Fleet
              </h2>
            </div>
            <a
              href="/inventory"
              className="text-xs font-bold uppercase tracking-widest text-zinc-300 hover:text-red-500 transition-colors border-b border-red-600/50 pb-2"
            >
              View All Inventory
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <motion.a
                key={car.id}
                href={`/inventory/${car.id}`}
                whileHover={{ y: -10 }}
                className="group relative bg-[#0a0a0a] border border-white/10 overflow-hidden hover:border-red-600/50 transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={car.main_image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 backdrop-blur-md px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                    Featured
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold tracking-tighter text-white group-hover:text-red-500 transition-colors">
                        {car.brand} {car.model}
                      </h3>
                      <p className="text-zinc-400 text-xs uppercase tracking-widest mt-1">
                        {car.year} • {car.fuel_type}
                      </p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                    <span className="text-lg font-bold tracking-tighter text-white">
                      ${parseFloat(car.price).toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-red-500 transition-colors flex items-center">
                      View Details <ChevronRight size={12} className="ml-1" />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&q=80&w=1200"
                alt="Showroom"
                className="w-full aspect-[4/5] object-cover grayscale brightness-75"
              />
              <div className="absolute -bottom-10 -right-10 hidden md:block">
                <div className="bg-red-600 text-white p-10 max-w-[240px]">
                  <p className="text-4xl font-bold tracking-tighter mb-2 italic">
                    25+
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] leading-relaxed text-white/90">
                    Years of Delivering Automotive Dreams
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-10">
              <div>
                <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
                  Heritage & Legacy
                </p>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase italic leading-tight text-white">
                  DEFINING THE <br />
                  <span className="text-red-600">ULTRA-LUXURY</span> <br />
                  EXPERIENCE
                </h2>
              </div>
              <p className="text-zinc-200 leading-relaxed text-lg">
                At KARABA, we don't just sell cars. We curate a collection of
                engineering marvels and historical legacies. Every vehicle in
                our showroom is selected for its rarity, performance, and
                unparalleled elegance.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="w-10 h-10 border-2 border-red-600/50 flex items-center justify-center text-red-500">
                    <ShieldCheck size={20} />
                  </div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest">
                    Certified Authenticity
                  </h4>
                  <p className="text-zinc-300 text-xs leading-relaxed">
                    Every vehicle undergoes a 200-point inspection by certified
                    specialists.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="w-10 h-10 border-2 border-red-600/50 flex items-center justify-center text-red-500">
                    <Zap size={20} />
                  </div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-widest">
                    White-Glove Delivery
                  </h4>
                  <p className="text-zinc-300 text-xs leading-relaxed">
                    Global enclosed transport options ensuring pristine arrival.
                  </p>
                </div>
              </div>
              <a
                href="/about"
                className="inline-block border-b-2 border-red-600 pb-2 text-xs font-bold uppercase tracking-widest text-white hover:text-red-500 transition-colors"
              >
                Our Story
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[#050505] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-16">
            The Circle of Trust
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="space-y-8">
                <div className="flex justify-center space-x-1 text-red-600">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-zinc-200 italic tracking-tight leading-relaxed">
                  "{t.text}"
                </p>
                <div>
                  <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-1">
                    {t.name}
                  </h5>
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest">
                    {t.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=2000"
            alt="CTA Background"
            className="w-full h-full object-cover brightness-[0.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase italic mb-10 leading-tight text-white">
            READY TO COMMENCE <br />
            YOUR <span className="text-red-600">JOURNEY?</span>
          </h2>
          <p className="text-zinc-200 text-lg mb-12 max-w-2xl mx-auto">
            Speak with our acquisition specialists to discover the perfect
            addition to your collection.
          </p>
          <a
            href="/contact"
            className="px-12 py-6 bg-red-600 text-white font-bold uppercase tracking-widest text-xs hover:bg-red-700 transition-colors inline-block"
          >
            Inquire Now
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
