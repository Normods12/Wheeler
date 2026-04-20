import { Calendar, Clock } from "lucide-react";

export default function DateTimePicker({ startDate, endDate, onStartDateChange, onEndDateChange }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-2">
            <Calendar size={12} /> Pickup Date & Time
          </label>
          <div className="relative group">
            <input
              type="datetime-local"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              value={startDate}
              min={new Date().toISOString().slice(0, 16)}
              onChange={(e) => onStartDateChange(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-2">
            <Clock size={12} /> Return Date & Time
          </label>
          <div className="relative group">
            <input
              type="datetime-local"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              value={endDate}
              min={startDate || new Date().toISOString().slice(0, 16)}
              onChange={(e) => onEndDateChange(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}