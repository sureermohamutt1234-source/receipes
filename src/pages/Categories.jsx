import React, { useState } from "react";
import recipes from "../data/recipes";



function Categories() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    "all",
    "desserts",
    "dinner",
    "lunch",
    "breakfast",
  ];

  const filteredRecipes =
    selectedCategory === "all"
      ? recipes
      : recipes.filter(
          (recipe) => recipe.category === selectedCategory
        );

  return (
    <main className="container">
      <h1>Recipe Categories</h1>

      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "filter active-filter"
                : "filter"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="recipe-grid">
        {filteredRecipes.map((recipe) => (
          <div className="recipe-card" key={recipe.id}>
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
            <span className="category">
              {recipe.category}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Categories;