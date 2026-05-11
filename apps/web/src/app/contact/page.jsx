"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const mutation = useMutation({
    mutationFn: async (data) => {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to send message");
      return response.json();
    },
    onSuccess: () => {
      toast.success("Message sent successfully. We will be in touch shortly.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    },
    onError: () => {
      toast.error("Failed to send message. Please try again.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navigation />

      <header className="pt-40 pb-20 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
            Get In Touch
          </p>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase italic text-white">
            CONTACT <span className="text-red-600">SPECIALISTS</span>
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Contact Info */}
          <div className="space-y-16">
            <div className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tighter uppercase italic text-white">
                Our Headquarters
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border-2 border-red-600/50 flex items-center justify-center text-red-500 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">
                      Global Flagship
                    </p>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      123 Luxury Boulevard, Beverly Hills,
                      <br />
                      California, 90210, USA
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border-2 border-red-600/50 flex items-center justify-center text-red-500 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">
                      Acquisition Desk
                    </p>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      +1 (555) LUXE-888
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 border-2 border-red-600/50 flex items-center justify-center text-red-500 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">
                      Private Correspondence
                    </p>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      inquiry@karaba.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-bold tracking-tighter uppercase italic text-white">
                Service Hours
              </h2>
              <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2">
                    Monday — Friday
                  </p>
                  <p className="text-zinc-300">09:00 AM — 08:00 PM</p>
                </div>
                <div>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2">
                    Saturday
                  </p>
                  <p className="text-zinc-300">10:00 AM — 06:00 PM</p>
                </div>
                <div>
                  <p className="text-white text-[10px] font-bold uppercase tracking-widest mb-2">
                    Sunday
                  </p>
                  <p className="text-zinc-300 italic">
                    By Private Appointment Only
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video bg-[#0a0a0a] border-2 border-white/10 relative overflow-hidden grayscale opacity-50">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200"
                alt="Map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-red-600 text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors cursor-pointer">
                  View Location on Maps
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#0a0a0a] border-2 border-white/20 p-12 lg:p-16">
            <h2 className="text-2xl font-bold tracking-tighter uppercase italic mb-12 text-white">
              Submit Inquiry
            </h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-black border-2 border-white/10 text-white p-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-red-600 transition-colors"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-black border-2 border-white/10 text-white p-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-red-600 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full bg-black border-2 border-white/10 text-white p-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-red-600 transition-colors"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-black border-2 border-white/10 text-white p-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-red-600 transition-colors resize-none"
                ></textarea>
              </div>
              <button
                disabled={mutation.isPending}
                type="submit"
                className="w-full py-6 bg-red-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                <span>
                  {mutation.isPending ? "SENDING..." : "DISPATCH INQUIRY"}
                </span>
                {!mutation.isPending && <Send size={14} />}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
