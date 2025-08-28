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

const RecipiesCard = ({
  recipes,
  handleRecipeClick,
  toggleFavorite,
  isFavorite,
  searchTerm,
  isSearchActive,
  currentPage,
  recipesPerPage,
  setCurrentPage,
}) => {
  return (
    <>
      {recipes.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800">
              {isSearchActive
                ? `Found ${recipes.length} recipe${
                    recipes.length !== 1 ? "s" : ""
                  } with "${searchTerm}"`
                : `Discover Popular Recipes (${recipes.length} total)`}
            </h3>
          </div>

          {/* Paginated Results */}
          {(() => {
            const startIndex = (currentPage - 1) * recipesPerPage;
            const endIndex = startIndex + recipesPerPage;
            const currentRecipes = recipes.slice(startIndex, endIndex);
            const totalPages = Math.ceil(recipes.length / recipesPerPage);

            return (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {currentRecipes.map((recipe) => (
                    <div
                      key={recipe.idMeal}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                      onClick={() => handleRecipeClick(recipe)}
                    >
                      <div className="relative">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(recipe);
                          }}
                          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
                            isFavorite(recipe)
                              ? "bg-red-100 text-red-600 hover:bg-red-200"
                              : "bg-white/80 text-gray-600 hover:bg-white hover:text-red-600"
                          }`}
                        >
                          <Heart
                            className={`w-5 h-5 ${
                              isFavorite(recipe) ? "fill-current" : ""
                            }`}
                          />
                        </button>
                      </div>
                      <div className="p-6">
                        <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                          {recipe.strMeal}
                        </h4>
                        <div className="flex items-center text-gray-600">
                          <Utensils className="w-4 h-4 mr-2" />
                          <span className="text-sm">
                            Click to view full recipe
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center space-x-2">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>

                    <div className="flex space-x-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                        (page) => {
                          // Show first page, last page, current page, and pages around current page
                          if (
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 1 && page <= currentPage + 1)
                          ) {
                            return (
                              <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-4 py-2 rounded-lg transition-colors ${
                                  currentPage === page
                                    ? "bg-orange-600 text-white"
                                    : "border border-gray-300 text-gray-600 hover:bg-gray-50"
                                }`}
                              >
                                {page}
                              </button>
                            );
                          } else if (
                            (page === currentPage - 2 && currentPage > 3) ||
                            (page === currentPage + 2 &&
                              currentPage < totalPages - 2)
                          ) {
                            return (
                              <span key={page} className="px-2 text-gray-400">
                                ...
                              </span>
                            );
                          }
                          return null;
                        }
                      )}
                    </div>

                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>
                )}

                {/* Page info */}
                <div className="text-center mt-4 text-gray-600 text-sm">
                  Showing {startIndex + 1}-{Math.min(endIndex, recipes.length)}{" "}
                  of {recipes.length} recipes
                </div>
              </>
            );
          })()}
        </div>
      )}
    </>
  );
};

export default RecipiesCard;
