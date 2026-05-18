import { Search } from "lucide-react";

function SearchBar() {
  return (
    <div className="w-[65%] h-10 flex items-center px-3 border border-gray-200 rounded-md">
      <Search className="w-5 h-5 text-muted" />
      <input
        type="text"
        placeholder="Search for compaigns, customers, etc."
        className="w-full h-full px-2 focus:outline-none"
      />
    </div>
  );
}

export default SearchBar;
