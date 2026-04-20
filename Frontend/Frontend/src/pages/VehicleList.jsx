import { useState, useEffect } from "react";
import VehicleCard from "../components/vehicles/VehicleCard";
import CategoryTabs from "../components/vehicles/CategoryTabs";
import SearchBar from "../components/vehicles/SearchBar";
import VehicleFilters from "../components/vehicles/VehicleFilters";
import { getVehicles } from "../services/VehicleService";
import { Bike, Filter, Loader2, Search } from "lucide-react";

export default function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({ category: "ALL", status: null });

  useEffect(() => {
    loadVehicles();
  }, [filters]);

  const loadVehicles = async () => {
    try {
      setLoading(true);
      const categoryParam = filters.category === "ALL" ? null : filters.category;
      const data = await getVehicles(categoryParam, filters.status);
      setVehicles(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setFilters((prev) => ({ ...prev, category }));
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      vehicle.brand.toLowerCase().includes(search) ||
      vehicle.model.toLowerCase().includes(search) ||
      vehicle.registrationNumber.toLowerCase().includes(search)
    );
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
              Explore Our <span className="text-accent">Fleet</span>
            </h1>
            <p className="text-gray-400 max-w-xl text-lg">
              Premium two-wheelers for every journey. From city scooters to high-performance motorcycles.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-gray-900/50 p-2 rounded-2xl border border-gray-800">
             <div className="bg-accent/10 p-3 rounded-xl">
               <Bike className="text-accent" size={24} />
             </div>
             <div className="pr-4">
               <div className="text-sm text-gray-500 font-bold uppercase tracking-wider">Total Available</div>
               <div className="text-2xl font-black text-white">{vehicles.length} Units</div>
             </div>
          </div>
        </div>

        {/* Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-4">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>
          <div className="lg:col-span-8 flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <CategoryTabs
                selectedCategory={selectedCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>
            <button className="flex items-center gap-2 bg-gray-900 border border-gray-800 hover:border-accent/50 px-6 py-3 rounded-xl transition-all group">
              <Filter size={18} className="text-gray-400 group-hover:text-accent" />
              <span className="font-bold text-sm">Filters</span>
            </button>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="text-accent animate-spin mb-4" size={48} />
            <p className="text-gray-500 font-medium tracking-widest uppercase text-sm">Igniting Engines...</p>
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/50 p-10 rounded-3xl text-center">
            <p className="text-red-500 font-bold text-xl mb-2">Something went wrong</p>
            <p className="text-red-400/70">{error}</p>
            <button onClick={loadVehicles} className="mt-6 bg-red-500 text-white px-8 py-3 rounded-xl font-bold">Try Again</button>
          </div>
        ) : filteredVehicles.length === 0 ? (
          <div className="bg-gray-900/30 border border-gray-800 border-dashed p-20 rounded-3xl text-center">
            <Search className="text-gray-700 mx-auto mb-4" size={64} />
            <p className="text-gray-500 font-bold text-xl mb-1">No matches found</p>
            <p className="text-gray-600">Try adjusting your filters or search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}