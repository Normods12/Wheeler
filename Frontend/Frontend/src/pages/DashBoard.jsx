import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/authContext";
import { getUserBookings, cancelBooking } from "../services/BookingService";
import BookingCard from "../components/bookings/BookingCard";
import { 
  History, Clock, CheckCircle2, AlertCircle, 
  User, LayoutDashboard, Settings, Loader2
} from "lucide-react";

export default function DashBoard() {
  const auth = useAuth();
  const user = auth?.user || JSON.parse(localStorage.getItem("user") || "null");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let userId = user?.userId;
    if (!userId) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        userId = parsed?.userId || parsed?.id;
      }
    }
    
    if (userId && loading) {
      loadBookingsForUser(userId);
    }
  }, []);

  const loadBookingsForUser = async (userId) => {
    try {
      setLoading(true);
      const data = await getUserBookings(userId);
      setBookings(data);
    } catch (err) {
      setError(err.message || "Failed to load rental history");
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async () => {
    if (!user?.userId) return;
    await loadBookingsForUser(user.userId);
  };

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id);
      loadBookings(); // Refresh list
    } catch (err) {
      alert(err.message || "Cancellation failed");
    }
  };

  // Show all bookings as active since status is null
  const activeBookings = bookings;
  const pastBookings = [];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-gray-900/50 hidden md:flex flex-col p-6">
        <div className="space-y-6">
          <div className="text-accent font-black text-xl mb-10 px-2">DASHBOARD</div>
          <nav className="space-y-2">
            <Link to="/dashboard" className="w-full flex items-center gap-3 px-4 py-3 bg-accent text-black rounded-xl font-bold transition-all">
              <LayoutDashboard size={20} /> My Rentals
            </Link>
            <Link to="/profile" className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl font-bold transition-all">
              <User size={20} /> Profile
            </Link>
            <Link to="/profile" className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl font-bold transition-all">
              <Settings size={20} /> Settings
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 max-w-5xl">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-white">Hello, {user?.firstName || "Rider"}!</h1>
            <p className="text-gray-500 font-medium">Manage your active rentals and booking history here.</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl flex items-center gap-4">
             <div className="bg-accent/10 p-2 rounded-lg">
                <CheckCircle2 size={24} className="text-accent" />
             </div>
             <div>
                <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Member Status</div>
                <div className="text-sm font-bold text-white">Verified Customer</div>
             </div>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="text-accent animate-spin mb-4" size={48} />
            <p className="text-gray-500 font-bold tracking-widest uppercase text-sm">Fetching your rides...</p>
          </div>
        ) : (
          <div className="space-y-12">
            
            {/* Active Section */}
            <section>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6 text-accent">
                <Clock size={20} /> Active & Upcoming
              </h2>
              {activeBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeBookings.map(booking => (
                    <BookingCard 
                      key={booking.id} 
                      booking={booking} 
                      onCancel={() => handleCancel(booking.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-gray-900/30 border border-gray-800 border-dashed p-10 rounded-3xl text-center">
                  <p className="text-gray-500">No active bookings found.</p>
                </div>
              )}
            </section>

            {/* History Section */}
            <section>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-6 text-gray-400">
                <History size={20} /> Past Rentals
              </h2>
              {pastBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-80">
                  {pastBookings.map(booking => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              ) : (
                <div className="text-gray-600 italic">No previous rental history available.</div>
              )}
            </section>

          </div>
        )}

        {error && (
          <div className="mt-10 bg-red-500/10 border border-red-500/50 p-4 rounded-xl flex items-center gap-3 text-red-500">
            <AlertCircle size={20} />
            <span className="font-medium">{error}</span>
          </div>
        )}
      </main>
    </div>
  );
}