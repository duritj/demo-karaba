"use client";

import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/20 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">
            KAR<span className="text-red-600">ABA</span>
          </span>
          <p className="text-zinc-300 text-sm leading-relaxed">
            Curating the world's most extraordinary luxury vehicles. Experience
            unparalleled automotive excellence with KARABA.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-zinc-400 hover:text-red-500 transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-red-500 transition-colors"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-red-500 transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
            Quick Links
          </h4>
          <ul className="space-y-4 text-sm text-zinc-300">
            <li>
              <a href="/" className="hover:text-red-500 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="/inventory"
                className="hover:text-red-500 transition-colors"
              >
                Inventory
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-red-500 transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:text-red-500 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
            Inventory
          </h4>
          <ul className="space-y-4 text-sm text-zinc-300">
            <li>
              <a
                href="/inventory?brand=Ferrari"
                className="hover:text-red-500 transition-colors"
              >
                Ferrari
              </a>
            </li>
            <li>
              <a
                href="/inventory?brand=Lamborghini"
                className="hover:text-red-500 transition-colors"
              >
                Lamborghini
              </a>
            </li>
            <li>
              <a
                href="/inventory?brand=Bugatti"
                className="hover:text-red-500 transition-colors"
              >
                Bugatti
              </a>
            </li>
            <li>
              <a
                href="/inventory?brand=Porsche"
                className="hover:text-red-500 transition-colors"
              >
                Porsche
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">
            Contact Us
          </h4>
          <ul className="space-y-4 text-sm text-zinc-300">
            <li className="flex items-center space-x-3">
              <MapPin size={16} className="text-red-500" />
              <span>123 Luxury Blvd, Beverly Hills, CA</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={16} className="text-red-500" />
              <span>+1 (555) 000-9999</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={16} className="text-red-500" />
              <span>inquiry@karaba.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 text-center">
        <p className="text-zinc-500 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} KARABA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
