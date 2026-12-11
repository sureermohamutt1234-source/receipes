
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <h1 className="text-8xl font-bold text-pink-700">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found!
      </h2>

      <p className="text-gray-600 mt-3">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-pink-700 text-white px-6 py-3 rounded-lg mt-7"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
