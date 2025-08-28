import React, { useState, useEffect } from "react";
import "./App.css";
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

import SearchRecipie from "./components/Search";
import RecipiesCard from "./components/RecipiesCard";
import Header from "./components/Header";
import RecipeDetails from "./components/RecipeDetails";
import Footer from "./components/Footer";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [allRecipes, setAllRecipes] = useState([]);
  const [error, setError] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(true);

  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const recipesPerPage = 9;

  // Common ingredients for suggestions

  // Quick cooking time filters
  const timeFilters = [
    { label: "Quick (< 30 min)", value: "quick" },
    { label: "Medium (30-60 min)", value: "medium" },
    { label: "Leisurely (> 60 min)", value: "long" },
  ];

  useEffect(() => {
    // Load favorites and search history from localStorage equivalent (using state)
    // In a real app, this would be localStorage
    fetchAllRecipes();
  }, []);

  const fetchAllRecipes = async () => {
    setLoading(true);
    setError("");

    try {
      // Fetch recipes with common ingredients to get a good variety
      const ingredients = ["chicken", "beef", "pasta", "rice", "salmon"];
      const allRecipePromises = ingredients.map((ingredient) =>
        fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
        ).then((response) => response.json())
      );

      const results = await Promise.all(allRecipePromises);

      // Combine all recipes and remove duplicates
      const combinedRecipes = [];
      const seenIds = new Set();

      results.forEach((result) => {
        if (result.meals) {
          result.meals.forEach((meal) => {
            if (!seenIds.has(meal.idMeal)) {
              seenIds.add(meal.idMeal);
              combinedRecipes.push(meal);
            }
          });
        }
      });

      // Shuffle the recipes for variety
      const shuffled = combinedRecipes.sort(() => 0.5 - Math.random());
      setAllRecipes(shuffled);
      setRecipes(shuffled);
    } catch (err) {
      setError(
        "Failed to fetch recipes. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const searchRecipes = async (ingredient) => {
    if (!ingredient.trim()) return;

    setLoading(true);
    setError("");
    setShowSuggestions(false);

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient.trim()}`
      );
      const data = await response.json();

      if (data.meals) {
        setRecipes(data.meals);
        // Add to search history
        setSearchHistory((prev) => {
          const newHistory = [
            ingredient,
            ...prev.filter((item) => item !== ingredient),
          ];
          console.log("currentPage Before :- ", currentPage);
          setCurrentPage(1);
          console.log("currentPage After :- ", currentPage);
          return newHistory.slice(0, 5);
        });
      } else {
        setRecipes([]);
        setError(
          `No recipes found with "${ingredient}". Try a different ingredient!`
        );
      }
    } catch (err) {
      setError(
        "Failed to fetch recipes. Please check your internet connection and try again."
      );
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipeDetails = async (recipeId) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
      );
      const data = await response.json();
      if (data.meals && data.meals[0]) {
        setRecipeDetails(data.meals[0]);
      }
    } catch (err) {
      setError("Failed to fetch recipe details.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    searchRecipes(searchTerm);
    setCurrentPage(1);
  };

  const handleIngredientClick = (ingredient) => {
    setSearchTerm(ingredient);
    searchRecipes(ingredient);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
    fetchRecipeDetails(recipe.idMeal);
  };

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const isFavorite = prev.some((fav) => fav.idMeal === recipe.idMeal);
      if (isFavorite) {
        return prev.filter((fav) => fav.idMeal !== recipe.idMeal);
      } else {
        return [...prev, recipe];
      }
    });
  };

  const isFavorite = (recipe) => {
    return favorites.some((fav) => fav.idMeal === recipe.idMeal);
  };

  const parseIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(
          `${measure ? measure.trim() + " " : ""}${ingredient.trim()}`
        );
      }
    }
    return ingredients;
  };

  const resetSearch = () => {
    setSearchTerm("");
    setRecipes([]);
    setError("");
    setSelectedRecipe(null);
    setRecipeDetails(null);
    setShowSuggestions(true);
    setCurrentPage(1);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        {/* Header */}
        <Header favorites={favorites}></Header>
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Search Section */}
          <SearchRecipie
            handleSearch={handleSearch}
            handleIngredientClick={handleIngredientClick}
            resetSearch={resetSearch}
            setSearchTerm={setSearchTerm}
            searchRecipes={searchRecipes}
            loading={loading}
            searchTerm={searchTerm}
            recipes={recipes}
            searchHistory={searchHistory}
            showSuggestions={showSuggestions}
            error={error}
          ></SearchRecipie>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8">
              <p className="text-red-700 text-center">{error}</p>
            </div>
          )}

          {/* Results */}
          <RecipiesCard
            handleRecipeClick={handleRecipeClick}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
            searchTerm={searchTerm}
            recipes={recipes}
            isSearchActive={isSearchActive}
            currentPage={currentPage}
            recipesPerPage={recipesPerPage}
            setCurrentPage={setCurrentPage}
          ></RecipiesCard>

          {/* Recipe Details Modal */}

          <RecipeDetails
            toggleFavorite={toggleFavorite}
            parseIngredients={parseIngredients}
            isFavorite={isFavorite}
            setRecipeDetails={setRecipeDetails}
            setSelectedRecipe={setSelectedRecipe}
            selectedRecipe={selectedRecipe}
            recipeDetails={recipeDetails}
          ></RecipeDetails>

          {/* Footer */}
          <Footer></Footer>
        </div>
      </div>
    </>
  );
};

export default App;
