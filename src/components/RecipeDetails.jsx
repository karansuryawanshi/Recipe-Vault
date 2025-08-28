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

const RecipeDetails = ({
  selectedRecipe,
  recipeDetails,
  toggleFavorite,
  parseIngredients,
  isFavorite,
  setSelectedRecipe,
  setRecipeDetails,
}) => {
  return (
    <>
      {selectedRecipe && recipeDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-800">
                {recipeDetails.strMeal}
              </h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(selectedRecipe);
                  }}
                  className={`p-2 rounded-full transition-colors ${
                    isFavorite(selectedRecipe)
                      ? "bg-red-100 text-red-600 hover:bg-red-200"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-red-600"
                  }`}
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isFavorite(selectedRecipe) ? "fill-current" : ""
                    }`}
                  />
                </button>
                <button
                  onClick={() => {
                    setSelectedRecipe(null);
                    setRecipeDetails(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img
                    src={recipeDetails.strMealThumb}
                    alt={recipeDetails.strMeal}
                    className="w-full rounded-xl shadow-lg"
                  />

                  <div className="mt-6">
                    <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                      <Utensils className="w-5 h-5 mr-2 text-orange-600" />
                      Ingredients
                    </h4>
                    <ul className="space-y-2">
                      {parseIngredients(recipeDetails).map(
                        (ingredient, index) => (
                          <li
                            key={index}
                            className="text-gray-700 flex items-start"
                          >
                            <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {ingredient}
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-orange-600" />
                      Instructions
                    </h4>
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {recipeDetails.strInstructions}
                      </p>
                    </div>
                  </div>

                  {recipeDetails.strCategory && (
                    <div className="mb-4">
                      <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                        {recipeDetails.strCategory}
                      </span>
                    </div>
                  )}

                  {recipeDetails.strYoutube && (
                    <div className="mt-6">
                      <a
                        href={recipeDetails.strYoutube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium"
                      >
                        <svg
                          className="w-5 h-5 mr-2"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Watch Video Tutorial
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeDetails;
