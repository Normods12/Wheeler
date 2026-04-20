const statusConfig = {
  CONFIRMED: { color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
  ACTIVE: { color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
  COMPLETED: { color: "text-gray-400", bg: "bg-gray-400/10", border: "border-gray-400/20" },
  CANCELLED: { color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
};

export default function BookingStatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.COMPLETED;
  
  return (
    <span className={`px-2 py-0.5 rounded-md border ${config.bg} ${config.color} ${config.border} text-[9px] font-black uppercase tracking-tighter`}>
      {status}
    </span>
  );
}