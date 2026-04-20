const categories = [
  { id: "ALL", label: "All Bikes" },
  { id: "SCOOTER", label: "Scooters" },
  { id: "MOTORCYCLE", label: "Motorcycles" },
  { id: "EV", label: "Electric" },
];

export default function CategoryTabs({ selectedCategory, onCategoryChange }) {
  return (
    <div className="flex bg-gray-900/50 p-1.5 rounded-2xl border border-gray-800 backdrop-blur-sm overflow-x-auto no-scrollbar">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`flex-grow px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap ${
            selectedCategory === category.id
              ? "bg-accent text-black shadow-lg shadow-accent/20"
              : "text-gray-400 hover:text-white hover:bg-gray-800"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}