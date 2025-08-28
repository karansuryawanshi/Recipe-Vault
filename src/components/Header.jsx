import React from "react";
import { ChefHat, Heart } from "lucide-react";

const Header = ({ favorites }) => {
  return (
    <div className="bg-white shadow-lg border-b border-orange-100">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ChefHat className="w-8 h-8 text-orange-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Taylor's Kitchen Assistant
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            {favorites.length > 0 && (
              <div className="flex items-center text-orange-600">
                <Heart className="w-5 h-5 mr-1" />
                <span className="font-medium">
                  {favorites.length} favorites
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
