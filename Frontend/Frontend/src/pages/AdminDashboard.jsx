import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAdminStats } from "../hooks/useAdminStats";
import StatsCard from "../components/admin/StatsCard";
import { 
  Bike, Calendar, IndianRupee, AlertTriangle, Users, 
  List, Wrench, RefreshCcw, TrendingUp,
  ChevronRight, ArrowUpRight, Activity
} from "lucide-react";

export default function AdminDashboard() {
  const { stats, loading, error, refreshStats } = useAdminStats();

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <RefreshCcw className="text-accent animate-spin" size={48} />
    </div>
  );

  const menuItems = [
    { title: "Fleet Management", desc: "Add, edit, and manage bike inventory.", link: "/admin/vehicles", icon: <Bike />, color: "text-blue-400" },
    { title: "Booking Registry", desc: "Monitor all active and past rentals.", link: "/admin/bookings", icon: <List />, color: "text-purple-400" },
    { title: "Maintenance", desc: "Schedule and track vehicle service.", link: "/admin/maintenance", icon: <Wrench />, color: "text-orange-400" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight">Admin <span className="text-accent">Console</span></h1>
            <p className="text-gray-500 mt-1 font-medium">Real-time overview of your rental operations.</p>
          </div>
          <button 
            onClick={refreshStats}
            className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 border border-gray-800 px-6 py-3 rounded-2xl transition-all font-bold text-sm"
          >
            <RefreshCcw size={18} /> Refresh Data
          </button>
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-2xl text-red-500 mb-8 flex items-center gap-3">
            <AlertTriangle size={20} />
            <span className="font-bold">{error}</span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="Total Fleet"
            value={stats.totalVehicles}
            icon={<Bike />}
            trend={`${stats.availableVehicles} Available`}
            color="accent"
          />
          <StatsCard
            title="Active Bookings"
            value={stats.activeBookings}
            icon={<Calendar />}
            trend="Live Now"
            color="purple"
          />
          <StatsCard
            title="Monthly Revenue"
            value={`₹${stats.monthlyRevenue.toLocaleString()}`}
            icon={<IndianRupee />}
            trend="+12.5% vs Last Month"
            color="green"
          />
          <StatsCard
            title="Alerts"
            value={stats.overdueReturns}
            icon={<AlertTriangle />}
            trend="Action Required"
            color="red"
            isAlert={stats.overdueReturns > 0}
          />
        </div>

        {/* Operations Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black flex items-center gap-3 mb-6">
            <Activity className="text-accent" />
            Operations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((item, i) => (
              <Link 
                key={i} 
                to={item.link}
                className="group bg-gray-900 border border-gray-800 p-8 rounded-3xl hover:border-accent/50 transition-all duration-300 relative overflow-hidden"
              >
                <div className={`mb-6 p-4 rounded-2xl bg-gray-800 w-fit group-hover:scale-110 transition-transform ${item.color}`}>
                   {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{item.desc}</p>
                <div className="flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                   Explore <ChevronRight size={16} />
                </div>
                {/* Decorative background circle */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* Revenue chart placeholder / Activity Feed */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-3xl p-8">
<div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">Revenue Analytics</h3>
                <span className="flex items-center gap-1 text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full border border-green-400/20">
                  <TrendingUp size={14} /> ₹{stats.monthlyRevenue.toLocaleString()} this month
                </span>
              </div>
              <div className="h-64 flex items-end justify-between gap-2 mt-8">
                  {stats.monthlyRevenue > 0 ? (
                    [30, 45, 25, 60, 40, 80, 100].map((h, i) => (
                      <div key={i} className={`relative flex-grow rounded-t-lg transition-all duration-500 ${i === 6 ? 'bg-accent' : 'bg-gray-800 hover:bg-gray-700'}`} style={{ height: `${h}%` }}>
                        {i === 6 && (
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded">
                            ₹{stats.monthlyRevenue.toLocaleString()}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-500 text-center w-full py-8">
                      No revenue data available yet
                    </div>
                  )}
               </div>
           </div>
           
           <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
              <div className="space-y-6">
                {[
                  { user: "Sujal K.", action: "Booked Activa 6G", time: "2 mins ago" },
                  { user: "Admin", action: "Updated Duke 390 Status", time: "15 mins ago" },
                  { user: "Priya R.", action: "New Account Created", time: "1 hour ago" },
                  { user: "Sujal K.", action: "Completed Payment", time: "3 hours ago" },
                ].map((act, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2" />
                    <div>
                      <p className="text-sm text-gray-300 font-medium"><span className="text-white font-bold">{act.user}</span> {act.action}</p>
                      <span className="text-[10px] text-gray-600 uppercase font-black tracking-widest">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 border border-gray-800 rounded-xl text-xs font-bold text-gray-500 hover:text-white hover:border-gray-700 transition-colors uppercase tracking-widest">
                View All Activity
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}