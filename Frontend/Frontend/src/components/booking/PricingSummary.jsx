import { IndianRupee, Info } from "lucide-react";

export default function PricingSummary({ pricing, startDate, endDate }) {
  const calculateTotal = () => {
    if (!pricing || !startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffMs = end - start;
    const hours = Math.ceil(diffMs / (1000 * 60 * 60));
    
    if (hours <= 0) return null;

    let rate, rateLabel;
    if (hours < 24) {
      rate = pricing.hourlyRate;
      rateLabel = `${hours} Hours`;
    } else if (hours < 168) {
      const days = Math.ceil(hours / 24);
      rate = pricing.dailyRate;
      rateLabel = `${days} Days`;
    } else {
      const weeks = Math.ceil(hours / 168);
      rate = pricing.weeklyRate;
      rateLabel = `${weeks} Weeks`;
    }

    const baseAmount = rate * (hours < 24 ? hours : (hours < 168 ? Math.ceil(hours/24) : Math.ceil(hours/168)));
    const tax = baseAmount * 0.18; // 18% GST example
    const total = baseAmount + tax;

    return { baseAmount, tax, total, rateLabel };
  };

  const pricingDetails = calculateTotal();
  if (!pricingDetails) return null;

  return (
    <div className="bg-gray-800/30 rounded-2xl border border-gray-800 p-6 space-y-4 animate-in fade-in duration-500">
      <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
        <Info size={14} /> Fare Breakdown
      </h4>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">Duration</span>
          <span className="text-white font-bold">{pricingDetails.rateLabel}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">Base Fare</span>
          <div className="flex items-center text-white font-bold">
            <IndianRupee size={14} />
            <span>{pricingDetails.baseAmount}</span>
          </div>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-400">GST (18%)</span>
          <div className="flex items-center text-white font-bold">
            <IndianRupee size={14} />
            <span>{Math.round(pricingDetails.tax)}</span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-700 flex justify-between items-center">
        <span className="text-white font-bold">Total Amount</span>
        <div className="flex items-center text-accent text-2xl font-black">
          <IndianRupee size={24} />
          <span>{Math.round(pricingDetails.total)}</span>
        </div>
      </div>
    </div>
  );
}