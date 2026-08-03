function Shimmer() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-12 px-6">

      {/* Search Bar */}
      <div className="flex justify-end p-5">
        <div className="w-80 h-12 bg-gray-300 rounded-lg animate-pulse"></div>
      </div>

      {/* What's on your mind */}
      <div className="max-w-7xl mx-auto px-6 mt-8">

        <div className="h-10 w-72 bg-gray-300 rounded animate-pulse mb-10"></div>

        <div className="flex gap-10 overflow-hidden">

          {Array(8)
            .fill("")
            .map((_, index) => (
              <div
                key={index}
                className="flex flex-col items-center flex-shrink-0"
              >
                <div className="w-32 h-32 rounded-full bg-gray-300 animate-pulse"></div>

                <div className="w-24 h-5 mt-4 rounded bg-gray-300 animate-pulse"></div>
              </div>
            ))}
        </div>

        <div className="h-[2px] bg-gray-200 mt-10"></div>
      </div>

      {/* Restaurant Cards */}

      <div className="flex flex-wrap justify-center gap-8 mt-10">

        {Array(8)
          .fill("")
          .map((_, index) => (
            <div
              key={index}
              className="w-[300px] rounded-2xl overflow-hidden shadow-md"
            >
              <div className="w-full h-[220px] bg-gray-300 animate-pulse"></div>

              <div className="p-4">

                <div className="h-6 bg-gray-300 rounded animate-pulse mb-3"></div>

                <div className="h-4 w-40 bg-gray-300 rounded animate-pulse mb-3"></div>

                <div className="h-4 w-24 bg-gray-300 rounded animate-pulse"></div>

              </div>
            </div>
          ))}
      </div>

    </div>
  );
}

export default Shimmer;