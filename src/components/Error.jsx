import { Link } from "react-router";

function Error() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-50 via-white to-green-100 py-12 px-6">

      <h1 className="text-8xl font-extrabold text-red-500">
        404
      </h1>

      <h2 className="text-4xl font-bold text-gray-800 mt-4">
        Oops! Page Not Found
      </h2>

      <p className="text-gray-600 mt-3 text-lg">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="
          mt-6
          bg-green-700
          text-white
          px-6
          py-3
          rounded-lg
          hover:bg-green-800
          transition-all
          duration-300
          hover:scale-105
        "
      >
        Back to Home
      </Link>

    </div>
  );
}

export default Error;