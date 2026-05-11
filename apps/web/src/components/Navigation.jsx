"use client";

import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import classNames from "classnames";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Inventory", href: "/inventory" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [pathname, setPathname] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setPathname(window.location.pathname);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">
            KAR<span className="text-red-600">ABA</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={classNames(
                "text-sm font-medium tracking-widest uppercase transition-colors hover:text-red-500",
                pathname === item.href ? "text-white" : "text-zinc-300",
              )}
            >
              {item.name}
            </a>
          ))}
          <a
            href="/inventory"
            className="px-6 py-2 bg-red-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Explore Fleet
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/95 border-b border-white/20 px-6 py-8 flex flex-col space-y-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={classNames(
                "text-lg font-medium tracking-widest uppercase",
                pathname === item.href ? "text-white" : "text-zinc-300",
              )}
            >
              {item.name}
            </a>
          ))}
          <a
            href="/inventory"
            onClick={() => setIsOpen(false)}
            className="w-full py-4 bg-red-600 text-white text-center text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Explore Fleet
          </a>
        </motion.div>
      )}
    </nav>
  );
}
