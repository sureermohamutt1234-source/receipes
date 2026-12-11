
import { useState } from "react";
import recipes from "../data/recipes";

function Recipes() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  return (
    <main className="container">
      <h1>All Recipes</h1>

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <div
            className="recipe-card"
            key={recipe.id}
            onClick={() =>
              setSelectedRecipe(
                selectedRecipe?.id === recipe.id ? null : recipe
              )
            }
          >
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
            <span className="category">{recipe.category}</span>
          </div>
        ))}
      </div>

      {selectedRecipe && (
        <div className="detail-card">
          <button onClick={() => setSelectedRecipe(null)}>
            ← Back to Recipes
          </button>

          <h2>{selectedRecipe.title}</h2>

          <div className="detail-grid">
            <section>
              <h3>Ingredients</h3>
              <ul>
                {selectedRecipe.ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3>Instructions</h3>
              <ol>
                {selectedRecipe.instructions.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      )}
    </main>
  );
}

export default Recipes;
