import { Calendar, MapPin, IndianRupee, Trash2, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import BookingStatusBadge from "./BookingStatusBadge";

export default function BookingCard({ booking, onCancel }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const isCancellable = ["CONFIRMED", "ACTIVE"].includes(booking.status);

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all group shadow-lg">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-accent/10 p-3 rounded-xl group-hover:bg-accent group-hover:text-black transition-colors text-accent">
            <Calendar size={24} />
          </div>
          <div>
            <h3 className="font-bold text-white leading-tight">
              {booking.vehicle?.brand || booking.vehicleBrand || "Vehicle"} {booking.vehicle?.model || booking.vehicleModel || `#${booking.vehicleId}`}
            </h3>
            <div className="flex items-center gap-2 text-gray-500 text-[10px] uppercase font-black tracking-tighter mt-1">
              <span>Ref: #{booking.id}</span>
              <span>•</span>
              <BookingStatusBadge status={booking.status} />
            </div>
          </div>
        </div>
        <div className="text-right">
           <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Amount Paid</div>
           <div className="flex items-center justify-end text-white font-black text-lg">
              <IndianRupee size={16} />
              <span>{booking.totalAmount}</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-gray-800/50">
        <div>
          <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Pickup</span>
          <span className="text-sm font-medium text-gray-300">{formatDate(booking.startDate)}</span>
        </div>
        <div>
          <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Return</span>
          <span className="text-sm font-medium text-gray-300">{formatDate(booking.endDate)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mt-4">
        <Link to={`/vehicles/${booking.vehicleId || 1}`} className="flex-grow">
           <button className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 py-3 rounded-xl text-sm font-bold transition-all">
              <Eye size={16} /> Details
           </button>
        </Link>
        {isCancellable && (
          <button 
            onClick={() => {
              if (window.confirm("Are you sure you want to cancel this booking?")) {
                onCancel();
              }
            }}
            className="flex items-center justify-center gap-2 bg-red-900/10 hover:bg-red-900/30 text-red-500 px-4 py-3 rounded-xl text-sm font-bold transition-all border border-red-900/20"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
}