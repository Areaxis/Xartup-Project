import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center bg-white">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        404 – Page not found
      </h1>

      {/* Description */}
      <p className="text-gray-600 max-w-md mb-6">
        The page you're looking for doesn’t exist or may have been moved.
        Let’s get you back to discovering great startups.
      </p>

      {/* Button */}
      <Link
        to="/"
        className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
      >
        Back to Home Page
      </Link>

    </div>
  );
};

export default ErrorPage;