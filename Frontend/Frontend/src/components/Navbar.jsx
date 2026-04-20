import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { LogOut, User, Menu, Bike, Bell, Calendar, History } from "lucide-react";
import { useState } from "react";
import NotificationBell from "./notifications/NotificationBell";

export default function AppNavbar() {
  const navigate = useNavigate();
  const auth = useAuth();
  const user = auth?.user;
  const logout = auth?.logout;
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    if (logout) logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to={user ? "/dashboard" : "/"} className="flex items-center gap-2 group">
              <div className="bg-accent p-1.5 rounded-lg transform group-hover:rotate-12 transition-transform">
                <Bike size={20} className="text-black" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Wheeler<span className="text-accent">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/vehicles" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Browse Bikes
              </Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                  Admin Panel
                </Link>
              )}
              {user && (
                <>
                  <Link to="/my-bookings" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    <Calendar size={16} className="me-1" /> My Bookings
                  </Link>
                  <Link to="/rental-history" className="text-white hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    <History size={16} className="me-1" /> History
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <NotificationBell />
                  <Link to="/profile" className="text-gray-300 text-sm hover:text-accent">
                    <div className="bg-gray-800 p-1.5 rounded-full">
                      <User size={16} />
                    </div>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-gray-800 hover:bg-red-900/30 text-gray-300 hover:text-red-400 px-4 py-2 rounded-xl text-sm font-medium transition-all border border-gray-700 hover:border-red-900/50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login" className="text-white hover:text-accent px-4 py-2 text-sm font-medium">
                    Login
                  </Link>
                  <Link to="/signup" className="bg-accent hover:bg-yellow-400 text-black px-5 py-2 rounded-xl text-sm font-bold transition-all transform active:scale-95">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <Link to="/vehicles" className="text-white hover:text-accent block px-3 py-2 rounded-md text-base font-medium">
            Browse Bikes
          </Link>
          {user ? (
            <button onClick={handleLogout} className="text-red-400 w-full text-left px-3 py-2 rounded-md text-base font-medium">
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-accent block px-3 py-2 rounded-md text-base font-medium">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}