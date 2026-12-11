
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="container home">
      <h1>Welcome to Recipe Book</h1>

      <p>
        Discover delicious recipes and learn how to prepare
        your favorite meals.
      </p>

      <Link to="/recipes" className="main-button">
        Explore Recipes →
      </Link>
    </main>
  );
}

export default Home;
