"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "motion/react";
import {
  ChevronLeft,
  Share2,
  Heart,
  ShieldCheck,
  Mail,
  Phone,
  Calendar,
  Gauge,
  Zap,
  Fuel,
  Info,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import Navigation from "../../../components/Navigation";
import Footer from "../../../components/Footer";

export default function CarDetailPage({ params: { id } }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const {
    data: car,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["car", id],
    queryFn: async () => {
      const response = await fetch(`/api/cars/${id}`);
      if (!response.ok) throw new Error("Failed to fetch car details");
      return response.json();
    },
  });

  const inquiryMutation = useMutation({
    mutationFn: async (data) => {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, car_id: parseInt(id) }),
      });
      if (!response.ok) throw new Error("Failed to submit inquiry");
      return response.json();
    },
    onSuccess: () => {
      toast.success(
        "Inquiry submitted successfully. A specialist will contact you shortly.",
      );
      setFormData({ name: "", email: "", phone: "", message: "" });
    },
    onError: () => {
      toast.error("Failed to submit inquiry. Please try again.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    inquiryMutation.mutate(formData);
  };

  if (isLoading) return <div className="min-h-screen bg-black" />;
  if (error || !car)
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-zinc-300 uppercase tracking-widest text-xs">
        Vehicle not found.
      </div>
    );

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navigation />

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb / Action Bar */}
          <div className="flex items-center justify-between mb-12">
            <a
              href="/inventory"
              className="flex items-center text-zinc-400 hover:text-red-500 transition-colors text-[10px] font-bold uppercase tracking-[0.3em]"
            >
              <ChevronLeft size={16} className="mr-2" /> Back to Inventory
            </a>
            <div className="flex items-center space-x-6">
              <button className="text-zinc-400 hover:text-red-500 transition-colors">
                <Share2 size={20} />
              </button>
              <button className="text-zinc-400 hover:text-red-500 transition-colors">
                <Heart size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Gallery Section */}
            <div className="lg:col-span-8 space-y-6">
              <div className="aspect-[16/9] overflow-hidden bg-[#0a0a0a] border-2 border-white/10 relative">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={car.images[selectedImage]}
                  alt={car.model}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
                {car.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? "border-red-600"
                        : "border-white/10 opacity-50 hover:opacity-100 hover:border-red-600/50"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${car.model} ${idx}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Description */}
              <div className="py-12 border-t border-white/10 mt-12">
                <h2 className="text-2xl font-bold tracking-tighter uppercase italic mb-6 text-white">
                  Overview
                </h2>
                <p className="text-zinc-200 leading-relaxed text-lg">
                  {car.description}
                </p>
              </div>

              {/* Video Section */}
              {car.video_url && (
                <div className="py-12 border-t border-white/10">
                  <h2 className="text-2xl font-bold tracking-tighter uppercase italic mb-8 text-white">
                    Inspection Video
                  </h2>
                  <div className="aspect-video bg-[#0a0a0a] border-2 border-white/10">
                    <iframe
                      src={car.video_url}
                      className="w-full h-full"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Details */}
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-4">
                <p className="text-red-500 text-xs font-bold uppercase tracking-widest">
                  {car.year} • {car.brand}
                </p>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight italic uppercase text-white">
                  {car.model}
                </h1>
                <p className="text-3xl font-bold tracking-tighter text-white mt-4">
                  ${parseFloat(car.price).toLocaleString()}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-px bg-red-600/20 border-2 border-red-600/30 mt-10">
                <div className="bg-[#0a0a0a] p-6">
                  <div className="flex items-center text-red-500 mb-2">
                    <Zap size={14} className="mr-2" />
                    <span className="text-[9px] uppercase font-bold tracking-widest">
                      Power
                    </span>
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white">
                    {car.horsepower} HP
                  </p>
                </div>
                <div className="bg-[#0a0a0a] p-6">
                  <div className="flex items-center text-red-500 mb-2">
                    <Gauge size={14} className="mr-2" />
                    <span className="text-[9px] uppercase font-bold tracking-widest">
                      Mileage
                    </span>
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white">
                    {car.mileage.toLocaleString()} mi
                  </p>
                </div>
                <div className="bg-[#0a0a0a] p-6">
                  <div className="flex items-center text-red-500 mb-2">
                    <Fuel size={14} className="mr-2" />
                    <span className="text-[9px] uppercase font-bold tracking-widest">
                      Engine
                    </span>
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white">
                    {car.engine}
                  </p>
                </div>
                <div className="bg-[#0a0a0a] p-6">
                  <div className="flex items-center text-red-500 mb-2">
                    <Calendar size={14} className="mr-2" />
                    <span className="text-[9px] uppercase font-bold tracking-widest">
                      Year
                    </span>
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white">
                    {car.year}
                  </p>
                </div>
              </div>

              {/* Inquiry Form Card */}
              <div className="bg-[#0a0a0a] border-2 border-white/20 p-10 mt-12 space-y-8">
                <div>
                  <h3 className="text-xl font-bold tracking-tighter uppercase italic mb-2 text-white">
                    Inquire
                  </h3>
                  <p className="text-red-500 text-[10px] uppercase font-bold tracking-widest">
                    Receive private consultation
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">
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
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">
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
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-black border-2 border-white/10 text-white p-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-red-600 transition-colors resize-none"
                    ></textarea>
                  </div>
                  <button
                    disabled={inquiryMutation.isPending}
                    type="submit"
                    className="w-full py-5 bg-red-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors disabled:opacity-50"
                  >
                    {inquiryMutation.isPending
                      ? "Submitting..."
                      : "Request Inquiry"}
                  </button>
                </form>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-zinc-400">
                  <div className="flex items-center space-x-2">
                    <Phone size={14} className="text-red-500" />
                    <span className="text-[9px] font-bold tracking-widest uppercase">
                      +1 (555) 000-9999
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail size={14} className="text-red-500" />
                    <span className="text-[9px] font-bold tracking-widest uppercase">
                      inquiry@karaba.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
