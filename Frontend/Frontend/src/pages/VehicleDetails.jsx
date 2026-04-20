import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getVehicleById, getVehiclePricing } from "../services/VehicleService";
import { checkAvailability, createBooking } from "../services/BookingService";
import { useAuth } from "../context/authContext";
import { 
  Bike, MapPin, Shield, Star, IndianRupee, Clock, 
  Calendar, CheckCircle2, ChevronRight, ArrowLeft,
  Zap, Info, Loader2
} from "lucide-react";
import DateTimePicker from "../components/booking/DateTimePicker";
import PricingSummary from "../components/booking/PricingSummary";

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const auth = useAuth();
  const user = auth?.user || JSON.parse(localStorage.getItem("user") || "null");
  const vehicleId = parseInt(id);
  
  if (!vehicleId || isNaN(vehicleId)) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl text-red-500 mb-4">Invalid Vehicle ID</h2>
          <a href="/vehicles" className="text-accent hover:underline">Back to Catalog</a>
        </div>
      </div>
    );
  }
  
  const [vehicle, setVehicle] = useState(null);
  const [pricing, setPricing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [showBooking, setShowBooking] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [availability, setAvailability] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState(null);

  useEffect(() => {
    loadVehicle();
  }, [vehicleId]);

  const loadVehicle = async () => {
    if (!vehicleId || isNaN(vehicleId)) {
      setError("Invalid vehicle");
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const [vehicleData, pricingData] = await Promise.all([
        getVehicleById(vehicleId),
        getVehiclePricing(vehicleId).catch(() => null)
      ]);
      setVehicle(vehicleData);
      setPricing(pricingData);
    } catch (err) {
      setError(err.message || "Failed to load vehicle details");
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    
    try {
      setBookingLoading(true);
      setBookingError(null);
      
      // First check availability
      try {
        await checkAvailability(vehicleId, startDate, endDate);
      } catch (availErr) {
        setBookingError("Vehicle not available for selected dates. Please choose different dates.");
        setBookingLoading(false);
        return;
      }
      
      const bookingData = {
        vehicleId: vehicleId,
        startDate,
        endDate,
      };
      const result = await createBooking(bookingData);
      alert("Booking successful!");
      navigate("/dashboard");
    } catch (err) {
      const errorMsg = err?.message || err?.error || "Booking failed. Please try again.";
      setBookingError(errorMsg);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <Loader2 className="text-accent animate-spin" size={48} />
    </div>
  );

  if (error || !vehicle) return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-4">
      <div className="bg-red-500/10 border border-red-500/50 p-8 rounded-3xl text-center max-w-md">
        <Info className="text-red-500 mx-auto mb-4" size={48} />
        <h2 className="text-white font-bold text-xl mb-2">Error Loading Vehicle</h2>
        <p className="text-red-400 mb-6">{error || "Vehicle not found"}</p>
        <Link to="/vehicles" className="text-accent hover:underline font-bold">Back to Catalog</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white pb-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link to="/vehicles" className="flex items-center gap-2 text-gray-400 hover:text-accent transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to fleet</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: Gallery & Specs */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative group rounded-3xl overflow-hidden border border-gray-800 bg-gray-900 shadow-2xl">
             <img 
               src={vehicle.imageUrl || "https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=1200"} 
               className="w-full h-[500px] object-cover"
               alt={vehicle.model}
             />
             <div className="absolute top-6 left-6 flex gap-3">
                <span className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2">
                   <Star size={16} className="text-accent fill-accent" />
                   <span className="font-bold">4.9</span>
                </span>
             </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { icon: <Clock />, label: "Hours", val: "Unlimited" },
               { icon: <Shield />, label: "Safety", val: "Insured" },
               { icon: <Zap />, label: "Power", val: vehicle.category },
               { icon: <MapPin />, label: "Pickup", val: "Hitech City" },
             ].map((item, i) => (
               <div key={i} className="bg-gray-900 border border-gray-800 p-4 rounded-2xl flex flex-col items-center text-center gap-2 hover:border-accent/30 transition-colors">
                  <div className="text-accent opacity-70">{item.icon}</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm font-bold text-white">{item.val}</div>
               </div>
             ))}
          </div>

          <div className="space-y-4">
             <h3 className="text-2xl font-bold flex items-center gap-2">
                <Info className="text-accent" size={20} />
                Vehicle Description
             </h3>
             <p className="text-gray-400 leading-relaxed text-lg">
                Experience the thrill of the {vehicle.brand} {vehicle.model} ({vehicle.year}). 
                This {vehicle.category.toLowerCase()} is perfect for city commutes and weekend getaways. 
                Maintained in pristine condition with regular service records.
                Registration: <span className="text-accent font-mono">{vehicle.registrationNumber}</span>
             </p>
          </div>
        </div>

        {/* Right: Booking Sidebar */}
        <div className="lg:col-span-5">
           <div className="sticky top-24 space-y-6">
              <div className="bg-gray-900 rounded-3xl border border-gray-800 p-8 shadow-2xl relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h1 className="text-3xl font-black text-white">{vehicle.brand} {vehicle.model}</h1>
                      <div className="flex items-center gap-2 text-gray-400 mt-1">
                        <Bike size={14} />
                        <span className="text-sm font-medium">{vehicle.category} • {vehicle.year}</span>
                      </div>
                    </div>
                    <div className="bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                      Available
                    </div>
                  </div>

                  {!showBooking ? (
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-2xl border border-gray-800">
                           <span className="text-gray-400 font-medium">Daily Rate</span>
                           <div className="flex items-center text-2xl font-black text-white">
                              <IndianRupee size={20} />
                              <span>{pricing?.dailyRate || "499"}</span>
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div className="p-4 bg-gray-800/30 rounded-2xl border border-gray-800/50">
                              <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Hourly</span>
                              <div className="flex items-center text-lg font-bold text-gray-300">
                                <IndianRupee size={14} />
                                <span>{pricing?.hourlyRate || "49"}</span>
                              </div>
                           </div>
                           <div className="p-4 bg-gray-800/30 rounded-2xl border border-gray-800/50">
                              <span className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Weekly</span>
                              <div className="flex items-center text-lg font-bold text-gray-300">
                                <IndianRupee size={14} />
                                <span>{pricing?.weeklyRate || "2999"}</span>
                              </div>
                           </div>
                        </div>
                      </div>

                      <button 
                        onClick={() => setShowBooking(true)}
                        className="w-full bg-accent hover:bg-yellow-400 text-black py-5 rounded-2xl font-black text-lg shadow-lg shadow-accent/20 transition-all transform active:scale-95 flex items-center justify-center gap-2 group"
                      >
                        Reserve Now
                        <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <div className="flex items-center gap-2 text-accent mb-2">
                          <Calendar size={18} />
                          <span className="font-bold text-sm uppercase tracking-wider">Select Rental Period</span>
                       </div>
                       
                       {bookingError && (
                         <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl text-sm italic">
                            {bookingError}
                         </div>
                       )}

                       <DateTimePicker 
                         startDate={startDate} 
                         endDate={endDate}
                         onStartDateChange={setStartDate}
                         onEndDateChange={setEndDate}
                       />

                       {startDate && endDate && (
                         <PricingSummary 
                           pricing={pricing} 
                           startDate={startDate} 
                           endDate={endDate} 
                         />
                       )}

                       <div className="flex flex-col gap-3 pt-4">
                         <button 
                            disabled={!startDate || !endDate || bookingLoading}
                            onClick={handleBookNow}
                            className="w-full bg-accent hover:bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed text-black py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2"
                         >
                            {bookingLoading ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={20} />}
                            Confirm & Pay
                         </button>
                         <button 
                            onClick={() => setShowBooking(false)}
                            className="w-full bg-transparent hover:bg-gray-800 text-gray-400 py-3 rounded-xl text-sm font-bold transition-all"
                         >
                            Cancel
                         </button>
                       </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4 px-2">
                 <div className="flex items-center gap-2 text-[11px] text-gray-500 font-bold uppercase">
                    <CheckCircle2 size={14} className="text-accent" />
                    No Hidden Fees
                 </div>
                 <div className="flex items-center gap-2 text-[11px] text-gray-500 font-bold uppercase">
                    <CheckCircle2 size={14} className="text-accent" />
                    Instant Confirmation
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}