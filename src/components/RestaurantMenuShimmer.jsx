function RestaurantMenuShimmer() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 animate-pulse">

      <div className="max-w-4xl mx-auto py-12 px-6">

        {/* Restaurant Name */}
        <div className="w-72 h-10 bg-gray-300 rounded mb-8"></div>

        {/* Rating Card */}
        <div className="bg-white rounded-3xl p-8 shadow">

          <div className="w-48 h-6 bg-gray-300 rounded mb-5"></div>

          <div className="w-64 h-5 bg-gray-300 rounded mb-8"></div>

          <div className="space-y-4">
            <div className="w-56 h-5 bg-gray-300 rounded"></div>
            <div className="w-40 h-5 bg-gray-300 rounded"></div>
          </div>

        </div>

        {/* Deals */}
        <div className="w-56 h-8 bg-gray-300 rounded mt-12 mb-6"></div>

        <div className="flex gap-4 overflow-hidden">
          {[1,2,3].map((item)=>(
            <div
              key={item}
              className="w-72 h-24 bg-gray-300 rounded-2xl"
            ></div>
          ))}
        </div>

        {/* Menu */}
        <div className="mt-10 space-y-5">
          {[1,2,3,4,5].map((item)=>(
            <div
              key={item}
              className="flex justify-between items-center bg-white p-5 rounded-xl shadow"
            >
              <div>
                <div className="w-52 h-5 bg-gray-300 rounded mb-3"></div>
                <div className="w-28 h-4 bg-gray-300 rounded mb-2"></div>
                <div className="w-64 h-4 bg-gray-300 rounded"></div>
              </div>

              <div className="w-28 h-28 bg-gray-300 rounded-xl"></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default RestaurantMenuShimmer;