import { Search } from "lucide-react";

export default function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="text-gray-500 group-focus-within:text-accent transition-colors" size={20} />
      </div>
      <input
        type="text"
        placeholder="Search by brand, model or reg number..."
        className="block w-full pl-12 pr-4 py-4 bg-gray-900 border border-gray-800 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-inner"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
        <span className="text-[10px] font-bold text-gray-700 bg-gray-800 px-2 py-1 rounded-lg border border-gray-700">
          ESC
        </span>
      </div>
    </div>
  );
}