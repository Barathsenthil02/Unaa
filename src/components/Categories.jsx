import { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Categories({dishes}) {
  const image ="https://media-assets.swiggy.com/swiggy/image/upload/";
  const scrollRef = useRef(null);
  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -500,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 500,
      behavior: "smooth",
    });
  };

  return (
    <div className="max-w-7xl mx-auto mt-10">
      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          What's on your mind?
        </h1>

        <div className="flex gap-3">
          <button
            onClick={scrollLeft}
            className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
          >
            <FaArrowLeft />
          </button>

          <button
            onClick={scrollRight}
            className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth whitespace-nowrap"
      >
        {dishes.map((element) => (
          <div
            key={element.id}
            className="flex flex-col items-center flex-shrink-0 w-36"
          >
            <img
              src={image + element.imageId}
              alt={element.accessibility?.altText}
              className="w-32 h-42 object-cover rounded-[10px] mb-4 rounded-lg transition duration-300 hover:scale-110 cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;