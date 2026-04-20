import { ArrowUpRight, TrendingUp } from "lucide-react";

export default function StatsCard({ title, value, icon, trend, color, isAlert }) {
  const colorClasses = {
    accent: "text-accent bg-accent/10 border-accent/20",
    purple: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    green: "text-green-400 bg-green-400/10 border-green-400/20",
    red: "text-red-400 bg-red-400/10 border-red-400/20",
  };

  const selectedColor = colorClasses[color] || colorClasses.accent;

  return (
    <div className={`bg-gray-900 border ${isAlert ? 'border-red-500/50' : 'border-gray-800'} rounded-3xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 relative group overflow-hidden`}>
      <div className="flex justify-between items-start relative z-10">
        <div>
          <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest mb-1">{title}</p>
          <h3 className="text-3xl font-black text-white mb-2">{value}</h3>
          {trend && (
            <div className={`flex items-center gap-1.5 text-xs font-bold ${isAlert ? 'text-red-500' : 'text-gray-400 group-hover:text-white'} transition-colors`}>
              {!isAlert && <TrendingUp size={12} />}
              {trend}
            </div>
          )}
        </div>
        <div className={`p-4 rounded-2xl ${selectedColor} border shadow-lg group-hover:scale-110 transition-transform`}>
           {icon}
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="text-gray-800" size={48} />
      </div>
    </div>
  );
}