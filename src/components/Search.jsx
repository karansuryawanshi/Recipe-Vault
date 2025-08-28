import React from "react";
import {
  Search,
  Clock,
  Star,
  Utensils,
  Heart,
  X,
  Filter,
  RefreshCw,
} from "lucide-react";

const commonIngredients = [
  "chicken",
  "beef",
  "pasta",
  "rice",
  "salmon",
  "eggs",
  "tomatoes",
  "cheese",
  "onions",
  "garlic",
  "potatoes",
  "mushrooms",
  "spinach",
  "lemon",
  "shrimp",
  "pork",
];

const SearchRecipie = ({
  handleSearch,
  handleIngredientClick,
  resetSearch,
  setSearchTerm,
  searchTerm,
  recipes,
  searchHistory,
  showSuggestions,
  searchRecipes,
  loading,
  error,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          What's in your kitchen?
        </h2>
        <p className="text-gray-600">
          Enter an ingredient and discover delicious recipes you can make!
        </p>
      </div>

      <div className="flex gap-4 max-w-2xl mx-auto mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                searchRecipes(searchTerm);
              }
            }}
            placeholder="Enter an ingredient (e.g., chicken, pasta, tomatoes)"
            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading || !searchTerm.trim()}
          className="px-8 py-4 bg-orange-600 text-white rounded-xl hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors flex items-center gap-2"
        >
          {loading ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Search className="w-5 h-5" />
          )}
          {loading ? "Searching..." : "Find Recipes"}
        </button>
      </div>

      {/* Reset Button */}
      {(recipes.length > 0 || error) && (
        <div className="text-center mb-4">
          <button
            onClick={resetSearch}
            className="px-4 py-2 text-orange-600 hover:text-orange-700 font-medium transition-colors flex items-center gap-2 mx-auto"
          >
            <RefreshCw className="w-4 h-4" />
            Start New Search
          </button>
        </div>
      )}

      {/* Search History */}
      {searchHistory.length > 0 && showSuggestions && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Recent Searches:
          </h3>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((item, index) => (
              <button
                key={index}
                onClick={() => handleIngredientClick(item)}
                className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm hover:bg-orange-200 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ingredient Suggestions */}
      {showSuggestions && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Popular Ingredients:
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {commonIngredients.map((ingredient) => (
              <button
                key={ingredient}
                onClick={() => handleIngredientClick(ingredient)}
                className="px-4 py-2 bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-700 rounded-lg transition-colors text-sm font-medium"
              >
                {ingredient}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchRecipie;
