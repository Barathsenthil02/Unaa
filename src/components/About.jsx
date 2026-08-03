import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaMotorcycle,
  FaUsers,
  FaStar,
  FaUtensils,
  FaHeart,
} from "react-icons/fa";

function About() {
   window.scrollTo(0, 0)
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">

      {/* Hero Section */}

      <div className="py-20 text-center px-6">

        <h1 className="text-6xl font-extrabold text-green-800">
          About UNAA
        </h1>

        <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-9">
          UNAA connects food lovers with the best restaurants around them.
          We believe delicious food should be fresh, affordable and delivered
          quickly with love.
        </p>

      </div>

      {/* Story */}

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 px-8">

        <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition">

          <h2 className="text-4xl font-bold text-green-800 mb-6">
            Our Story
          </h2>

          <p className="text-gray-600 leading-8">
            UNAA started with one simple mission:
            bring tasty, hygienic and affordable food
            from the best restaurants directly to your doorstep.
          </p>

          <p className="text-gray-600 leading-8 mt-5">
            Every order is prepared with care and delivered
            with speed so our customers enjoy the best experience.
          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition">

          <h2 className="text-4xl font-bold text-green-800 mb-6">
            Our Mission
          </h2>

          <p className="text-gray-600 leading-8">
            To make ordering food simple, fast and enjoyable while supporting
            local restaurants and providing exceptional customer service.
          </p>

        </div>

      </div>

      {/* Statistics */}

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mt-20 px-8">

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <FaUtensils className="text-5xl text-green-700 mx-auto" />

          <h2 className="text-4xl font-bold mt-4">5000+</h2>

          <p className="text-gray-500 mt-2">
            Orders Delivered
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <FaUsers className="text-5xl text-green-700 mx-auto" />

          <h2 className="text-4xl font-bold mt-4">2500+</h2>

          <p className="text-gray-500 mt-2">
            Happy Customers
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <FaStar className="text-5xl text-yellow-500 mx-auto" />

          <h2 className="text-4xl font-bold mt-4">4.8</h2>

          <p className="text-gray-500 mt-2">
            Average Rating
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 transition">

          <FaMotorcycle className="text-5xl text-green-700 mx-auto" />

          <h2 className="text-4xl font-bold mt-4">120+</h2>

          <p className="text-gray-500 mt-2">
            Delivery Partners
          </p>

        </div>

      </div>

      {/* Why Choose */}

      <div className="max-w-7xl mx-auto mt-24 px-8">

        <h2 className="text-5xl font-bold text-center text-green-800 mb-14">
          Why Choose UNAA?
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:bg-green-700 hover:text-white transition">

            <FaLeaf className="text-5xl mx-auto mb-5" />

            <h3 className="font-bold text-2xl">
              Fresh Food
            </h3>

            <p className="mt-3">
              Only fresh ingredients from trusted restaurants.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:bg-green-700 hover:text-white transition">

            <FaMotorcycle className="text-5xl mx-auto mb-5" />

            <h3 className="font-bold text-2xl">
              Fast Delivery
            </h3>

            <p className="mt-3">
              Quick delivery right to your doorstep.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:bg-green-700 hover:text-white transition">

            <FaHeart className="text-5xl mx-auto mb-5" />

            <h3 className="font-bold text-2xl">
              Customer First
            </h3>

            <p className="mt-3">
              We always care about customer satisfaction.
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:bg-green-700 hover:text-white transition">

            <FaUtensils className="text-5xl mx-auto mb-5" />

            <h3 className="font-bold text-2xl">
              Quality Meals
            </h3>

            <p className="mt-3">
              Hygienic and delicious meals every day.
            </p>

          </div>

        </div>

      </div>

      {/* CTA */}

      <div className="max-w-5xl mx-auto mt-24 mb-20">

        <div className="bg-gradient-to-r from-green-900 to-green-700 rounded-3xl p-14 text-center text-white shadow-xl">

          <h2 className="text-5xl font-bold">
            Hungry?
          </h2>

          <p className="mt-5 text-xl text-green-100">
            Explore hundreds of delicious dishes near you.
          </p>

          <Link to="/">
            <button className="mt-8 bg-white text-green-700 font-bold px-10 py-4 rounded-full hover:scale-105 transition shadow-lg">
              Browse Menu
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default About;