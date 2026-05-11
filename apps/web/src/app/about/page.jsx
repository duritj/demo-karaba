"use client";

import { motion } from "motion/react";
import {
  Award,
  ShieldCheck,
  Users,
  Globe,
  Target,
  HeartHandshake,
} from "lucide-react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <Navigation />

      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1562141989-c5c79ac8f576?auto=format&fit=crop&q=80&w=2000"
            alt="About Hero"
            className="w-full h-full object-cover brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#050505]" />
        </div>
        <div className="relative z-10 text-center px-6">
          <p className="text-red-500 text-xs font-bold uppercase tracking-[0.5em] mb-6">
            Our Heritage
          </p>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase italic text-white">
            THE <span className="text-red-600">LEGACY</span> OF KARABA
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase italic leading-tight text-white">
                TWO DECADES OF <br />
                <span className="text-red-600">UNCOMPROMISING</span> STANDARDS
              </h2>
              <p className="text-zinc-200 text-lg leading-relaxed">
                Founded in 2001, KARABA was established with a singular vision:
                to create a sanctuary for the world's most discerning automotive
                enthusiasts. We recognized that acquiring a high-performance
                vehicle is more than a transaction—it's the fulfillment of a
                lifelong dream.
              </p>
              <p className="text-zinc-200 text-lg leading-relaxed">
                Over the years, we have cultivated exclusive relationships with
                the most prestigious manufacturers and private collectors
                globally, allowing us to source vehicles that are often never
                seen on the open market.
              </p>
              <div className="flex items-center space-x-12 pt-8 border-t border-white/10">
                <div>
                  <p className="text-3xl font-bold tracking-tighter text-red-500 mb-1">
                    500+
                  </p>
                  <p className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest">
                    Vehicles Delivered
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold tracking-tighter text-red-500 mb-1">
                    12
                  </p>
                  <p className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest">
                    Global Showrooms
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold tracking-tighter text-red-500 mb-1">
                    100%
                  </p>
                  <p className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest">
                    Discretion
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
                alt="Our Vision"
                className="w-full aspect-square object-cover grayscale brightness-50"
              />
              <div className="absolute inset-0 border-2 border-red-600/30 translate-x-6 translate-y-6 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-32 bg-[#0a0a0a] border-y border-white/10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
              Our Core Philosophy
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase italic text-white">
              THE PILLARS OF EXCELLENCE
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <ShieldCheck />,
                title: "Integrity",
                desc: "Every vehicle's history is meticulously documented and verified, ensuring absolute transparency.",
              },
              {
                icon: <Target />,
                title: "Precision",
                desc: "Our technical specialists represent the pinnacle of automotive expertise, from diagnostics to detailing.",
              },
              {
                icon: <Globe />,
                title: "Global Reach",
                desc: "Through our international network, we facilitate seamless acquisitions and deliveries across continents.",
              },
              {
                icon: <Award />,
                title: "Curation",
                desc: "We only select vehicles that represent the absolute peak of their respective marques.",
              },
              {
                icon: <Users />,
                title: "Relationships",
                desc: "Our clients are partners in a lifelong journey of automotive discovery and passion.",
              },
              {
                icon: <HeartHandshake />,
                title: "Exclusivity",
                desc: "Access to off-market rarities and priority allocations for upcoming releases.",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="p-10 border border-white/10 hover:border-red-600/50 transition-colors group"
              >
                <div className="w-12 h-12 border-2 border-red-600/50 flex items-center justify-center text-red-500 mb-8 group-hover:border-red-600 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-4">
                  {value.title}
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase italic mb-8 text-white">
            EXPERIENCE <span className="text-red-600">PERFECTION</span>
          </h2>
          <p className="text-zinc-300 mb-12 italic text-lg">
            "The best is only just good enough." — Sir Henry Royce
          </p>
          <a
            href="/inventory"
            className="px-12 py-6 bg-red-600 text-white font-bold uppercase tracking-widest text-xs hover:bg-red-700 transition-colors inline-block"
          >
            Explore Collection
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
