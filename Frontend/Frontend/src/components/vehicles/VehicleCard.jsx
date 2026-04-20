import { Link } from "react-router-dom";
import { Bike, Shield, Zap, IndianRupee, MapPin, Star } from "lucide-react";

const statusConfig = {
  AVAILABLE: { color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
  BOOKED: { color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
  MAINTENANCE: { color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
};

const categoryIcons = {
  SCOOTER: <Zap size={14} />,
  MOTORCYCLE: <Bike size={14} />,
  EV: <Zap size={14} className="text-blue-400" />,
};

export default function VehicleCard({ vehicle }) {
  const status = statusConfig[vehicle.status] || { color: "text-gray-400", bg: "bg-gray-400/10", border: "border-gray-400/20" };

  return (
    <div className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:shadow-accent/5 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-800">
        <img
          src={vehicle.imageUrl || [
            "https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1568772585407-9361f9bf3c87?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1614165936126-2ed18e471b3b?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=800"
          ][(vehicle.id || 0) % 5]}
          alt={vehicle.model}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${status.bg} ${status.color} ${status.border} backdrop-blur-md`}>
            <div className={`w-1.5 h-1.5 rounded-full ${status.color.replace('text', 'bg')} animate-pulse`} />
            {vehicle.status}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-xl border border-white/10">
          <div className="flex items-center gap-1 text-accent">
            <Star size={12} fill="currentColor" />
            <span className="text-[10px] font-bold text-white">4.8</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-white font-bold text-lg leading-tight group-hover:text-accent transition-colors">
              {vehicle.brand} {vehicle.model}
            </h3>
            <div className="flex items-center gap-2 mt-1">
               <span className="flex items-center gap-1 text-gray-500 text-[11px] font-medium uppercase">
                {categoryIcons[vehicle.category]}
                {vehicle.category}
              </span>
              <span className="text-gray-700">•</span>
              <span className="text-gray-500 text-[11px] font-medium">{vehicle.year}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 my-4">
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <MapPin size={14} className="text-gray-600" />
            <span>Available in Hyderabad</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-xs">
            <Shield size={14} className="text-gray-600" />
            <span>Insurance included</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-800 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Per Day</span>
            <div className="flex items-center text-white font-black text-xl">
              <IndianRupee size={18} />
              <span>{vehicle.dailyRate || "400"}</span>
            </div>
          </div>
          
          <Link to={`/vehicles/${vehicle.id}`}>
            <button className="bg-gray-800 hover:bg-accent text-gray-300 hover:text-black p-3 rounded-xl transition-all duration-300 group/btn">
              <Zap size={20} className="group-hover/btn:fill-current" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}