"use client";

import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Filter,
  SlidersHorizontal,
  ChevronRight,
  X,
} from "lucide-react";
import { useState, useMemo } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

const BRANDS = [
  "All",
  "Ferrari",
  "Lamborghini",
  "Bugatti",
  "Porsche",
  "Rolls-Royce",
];

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const { data: cars = [], isLoading } = useQuery({
    queryKey: ["cars", selectedBrand],
    queryFn: async () => {
      const url = new URL("/api/cars", window.location.origin);
      if (selectedBrand !== "All") url.searchParams.set("brand", selectedBrand);
      const response = await fetch(url.toString());
      if (!response.ok) throw new Error("Failed to fetch cars");
      return response.json();
    },
  });

  const filteredCars = useMemo(() => {
    return cars.filter(
      (car) =>
        car.brand.toLowerCase().includes(search.toLowerCase()) ||
        car.model.toLowerCase().includes(search.toLowerCase()),
    );
  }, [cars, search]);

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navigation />

      <header className="pt-40 pb-20 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-4">
            Curated Collection
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic mb-12 text-white">
            OUR <span className="text-red-600">FLEET</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500"
                size={18}
              />
              <input
                type="text"
                placeholder="SEARCH BY BRAND OR MODEL..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#0a0a0a] border-2 border-white/20 text-white text-xs uppercase font-bold tracking-widest p-4 pl-12 outline-none hover:border-red-600/50 focus:border-red-600 transition-colors placeholder:text-zinc-500"
              />
            </div>

            <div className="flex items-center space-x-4 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`whitespace-nowrap px-6 py-3 text-[10px] font-bold uppercase tracking-widest border-2 transition-colors ${
                    selectedBrand === brand
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-transparent text-zinc-400 border-white/20 hover:border-red-600/50 hover:text-white"
                  }`}
                >
                  {brand}
                </button>
              ))}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-3 border-2 border-white/20 text-zinc-400 hover:text-red-500 hover:border-red-600/50 transition-colors"
              >
                <SlidersHorizontal size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-[#0a0a0a] border border-white/10 aspect-[16/10]"
              />
            ))}
          </div>
        ) : filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredCars.map((car) => (
                <motion.a
                  key={car.id}
                  href={`/inventory/${car.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-[#0a0a0a] border border-white/10 overflow-hidden hover:border-red-600/50 transition-all flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={car.main_image}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    {car.is_featured && (
                      <div className="absolute top-4 right-4 bg-red-600 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-xl font-bold tracking-tighter text-white group-hover:text-red-500 transition-colors">
                          {car.brand} {car.model}
                        </h3>
                        <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mt-2">
                          {car.year} • {car.fuel_type} • {car.engine}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-4 pb-8 border-b border-white/10 mb-6">
                      <div>
                        <p className="text-zinc-500 text-[9px] uppercase tracking-widest mb-1">
                          Mileage
                        </p>
                        <p className="text-white text-xs font-bold uppercase tracking-widest">
                          {car.mileage.toLocaleString()} mi
                        </p>
                      </div>
                      <div>
                        <p className="text-zinc-500 text-[9px] uppercase tracking-widest mb-1">
                          HP
                        </p>
                        <p className="text-white text-xs font-bold uppercase tracking-widest">
                          {car.horsepower} hp
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold tracking-tighter text-white">
                        ${parseFloat(car.price).toLocaleString()}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-red-500 transition-colors flex items-center">
                        View Details <ChevronRight size={12} className="ml-1" />
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-40 border border-dashed border-white/10">
            <p className="text-zinc-300 uppercase tracking-widest text-xs mb-4">
              No vehicles found matching your criteria.
            </p>
            <button
              onClick={() => setSearch("")}
              className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors border-b-2 border-red-600 pb-2"
            >
              Clear Search
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
