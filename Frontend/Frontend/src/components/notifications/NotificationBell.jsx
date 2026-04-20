import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, CheckCircle2, Info, Loader2, Calendar } from "lucide-react";
import { useNotifications } from "../../hooks/useNotifications";
import { useAuth } from "../../context/authContext";

export default function NotificationBell() {
  const auth = useAuth();
  const user = auth?.user;
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, loading } = useNotifications(user?.userId);

  const handleNotificationClick = (notification) => {
    markAsRead(notification.id);
    setIsOpen(false);
    
    if (notification.bookingId) {
      navigate(`/dashboard`, { state: { highlightBooking: notification.bookingId } });
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 1440) return `${Math.floor(minutes/60)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="p-2 rounded-xl hover:bg-gray-800 transition-colors relative group"
      >
        <Bell size={24} className={`${unreadCount > 0 ? 'text-accent' : 'text-gray-400'} group-hover:text-white transition-colors`} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center border-2 border-gray-900 animate-bounce">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute right-0 mt-4 w-96 bg-gray-900 border border-gray-800 rounded-3xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
              <h3 className="font-black text-lg text-white">Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {unreadCount} New
                </span>
              )}
            </div>
            
            <div className="max-h-[400px] overflow-y-auto no-scrollbar">
              {loading ? (
                <div className="p-10 flex justify-center">
                  <Loader2 className="text-accent animate-spin" />
                </div>
              ) : notifications.length === 0 ? (
                <div className="p-10 text-center text-gray-500 space-y-2">
                  <CheckCircle2 size={32} className="mx-auto opacity-20" />
                  <p className="text-sm font-medium">All caught up!</p>
                </div>
              ) : (
                notifications.slice(0, 5).map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`p-6 border-b border-gray-800/50 hover:bg-gray-800/50 transition-all cursor-pointer group relative ${notification.status !== "READ" ? 'bg-accent/5' : ''}`}
                  >
                    <div className="flex gap-4">
                      <div className={`p-2 rounded-xl ${notification.type === 'BOOKING' ? 'bg-blue-500/10 text-blue-400' : 'bg-accent/10 text-accent'}`}>
                        {notification.type === 'BOOKING' ? <Calendar size={18} /> : <Info size={18} />}
                      </div>
                      <div className="flex-grow space-y-1">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                            {notification.type || 'SYSTEM'}
                          </span>
                          <span className="text-[10px] text-gray-600 font-bold">
                            {formatDate(notification.createdAt)}
                          </span>
                        </div>
                        <p className={`text-sm leading-relaxed ${notification.status !== "READ" ? 'text-white font-bold' : 'text-gray-400'}`}>
                          {notification.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 bg-gray-900/80 border-t border-gray-800">
              <Link 
                to="/notifications" 
                onClick={() => setIsOpen(false)}
                className="block w-full py-3 text-center text-xs font-black text-gray-500 hover:text-accent uppercase tracking-widest transition-colors"
              >
                View All Activity
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}