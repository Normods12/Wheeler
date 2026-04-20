import { useState, useEffect } from "react";
import { useParams, useSearchParams, Link, useNavigate } from "react-router-dom";
import { 
  CheckCircle2, Calendar, MapPin, IndianRupee, 
  Download, ArrowRight, Bike, Mail, Phone,
  Loader2, Sparkles, ChevronRight
} from "lucide-react";
import { getBooking } from "../services/BookingService";

export default function BookingSuccess() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const bookingId = id || searchParams.get("booking");
  
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      const data = await getBooking(bookingId);
      setBooking(data);
    } catch (err) {
      setError(err.message || "Failed to load booking details");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center">
      <Loader2 className="text-accent animate-spin mb-4" size={48} />
      <p className="text-gray-500 font-bold tracking-widest uppercase text-sm">Securing your ride...</p>
    </div>
  );

  if (!booking) return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-gray-900 p-10 rounded-3xl border border-gray-800 max-w-md">
        <h2 className="text-white font-black text-2xl mb-4">No Booking Found</h2>
        <p className="text-gray-500 mb-8">We couldn't retrieve that booking record. Please check your dashboard.</p>
        <Link to="/vehicles" className="bg-accent text-black px-8 py-3 rounded-xl font-black block">Browse Vehicles</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Success Header */}
        <div className="text-center mb-16 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
          <div className="relative inline-flex items-center justify-center p-4 bg-accent/10 rounded-3xl border border-accent/20 mb-6 animate-bounce">
            <CheckCircle2 size={48} className="text-accent" />
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-4 flex items-center justify-center gap-3">
            Ride Confirmed <Sparkles className="text-accent" />
          </h1>
          <p className="text-gray-400 text-lg">
            Get ready to hit the road. Your booking ID is <span className="text-white font-black">#{booking.id}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* Booking Summary */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Bike size={160} />
               </div>
               
               <h3 className="text-xl font-black mb-8 flex items-center gap-2">
                 <Calendar className="text-accent" size={20} /> Booking Details
               </h3>

               <div className="space-y-8 relative z-10">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Vehicle</div>
                      <div className="text-xl font-bold text-white">{booking.vehicle?.brand} {booking.vehicle?.model}</div>
                      <div className="text-sm text-gray-500">{booking.vehicle?.registrationNumber}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Pickup</div>
                      <div className="text-sm font-bold text-gray-200">{formatDate(booking.startDate)}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Return</div>
                      <div className="text-sm font-bold text-gray-200">{formatDate(booking.endDate)}</div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-800 flex justify-between items-center">
                    <span className="text-gray-400 font-medium">Total Paid</span>
                    <div className="flex items-center text-3xl font-black text-accent">
                      <IndianRupee size={28} />
                      <span>{booking.totalAmount}</span>
                    </div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center gap-4">
                  <div className="bg-blue-500/10 p-3 rounded-xl text-blue-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase">Confirmation Email</div>
                    <div className="text-xs font-bold text-white">Sent to your inbox</div>
                  </div>
               </div>
               <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl flex items-center gap-4">
                  <div className="bg-green-500/10 p-3 rounded-xl text-green-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase">SMS Alert</div>
                    <div className="text-xs font-bold text-white">Sent to +91 98XXX XXX00</div>
                  </div>
               </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-accent rounded-3xl p-8 text-black relative overflow-hidden">
               <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-black/10 rounded-full blur-2xl" />
               <h3 className="text-2xl font-black mb-4">Pickup Info</h3>
               <div className="space-y-4 relative z-10">
                  <div className="flex items-start gap-3">
                     <MapPin size={20} className="mt-1" />
                     <div>
                        <p className="font-bold">Hitech City Hub</p>
                        <p className="text-xs font-medium opacity-70">Metro Station Gate No. 2, Hyderabad</p>
                     </div>
                  </div>
                  <p className="text-xs font-bold bg-black/5 px-4 py-3 rounded-xl">
                     💡 Please carry your original Driving License and one ID proof for verification.
                  </p>
               </div>
            </div>

            <div className="flex flex-col gap-3">
               <button 
                 onClick={() => window.print()}
                 className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-white py-4 rounded-2xl font-bold transition-all"
               >
                 <Download size={18} /> Download Invoice
               </button>
               <Link to="/dashboard" className="w-full">
                 <button className="w-full flex items-center justify-center gap-2 bg-white text-black py-4 rounded-2xl font-black transition-all group">
                   Manage My Bookings <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                 </button>
               </Link>
               <Link to="/vehicles" className="text-center text-gray-500 hover:text-white text-sm font-bold pt-2 transition-colors">
                  Book Another Ride
               </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}