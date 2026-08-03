import { useState, useRef, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addItem } from "../context/cartSlice";
import toast from "react-hot-toast";
import NoImage from "../assets/No_Image_Available.jpg";

function MenuItem({ element, img_url }) {
  const [showMore, setShowMore] = useState(false);
  const dispatch = useDispatch();
  const [isOverflow, setIsOverflow] = useState(false);

  const descRef = useRef(null);
  
// console.log(element)
  useEffect(() => {
    if (descRef.current) {
      setIsOverflow(
        descRef.current.scrollHeight >
          descRef.current.clientHeight
      );
    }
  }, []);

  const rating =
    element.card.info.ratings?.aggregatedRating?.rating;

  const ratingCount =
    element.card.info.ratings?.aggregatedRating
      ?.ratingCountV2;

  return (
    <div className="flex justify-between items-start py-8 border-b border-gray-200">

      {/* Left */}

      <div className="w-[68%]">

        <h2 className="text-xl font-bold text-gray-900">
          {element.card.info.name}
        </h2>

        <h3 className="text-lg font-semibold mt-2">
          ₹
          {Math.round(
            (element.card.info.defaultPrice ||
              element.card.info.price) / 100
          )}
        </h3>

        {rating && (
          <div className="flex items-center gap-1 mt-2">

            <FaStar className="text-green-600 text-sm" />

            <span className="text-green-700 font-bold">
              {rating}
            </span>

            <span className="text-gray-500">
              ({ratingCount})
            </span>

          </div>
        )}

        <p
          ref={descRef}
          className={`text-gray-500 mt-3 leading-7 ${
            showMore ? "" : "line-clamp-2"
          }`}
        >
          {element.card.info.description}
        </p>

        {isOverflow && (
          <button
            onClick={() =>
              setShowMore(!showMore)
            }
            className="font-semibold text-gray-700 hover:text-black"
          >
            {showMore ? "less" : "...more"}
          </button>
        )}

      </div>

      {/* Right */}

      <div className="relative">
       {
  element.card.info.imageId !== undefined &&
  element.card.info.imageId !== null ? (
    <img
      src={img_url + element.card.info.imageId}
      alt={element.card.info.name}
      className="w-44 h-36 rounded-2xl object-cover shadow-md hover:scale-105 transition duration-300"
    />
  ) : (
    <img
      src={NoImage}
      alt="No Image"
      className="w-44 h-36 rounded-2xl object-cover shadow-md hover:scale-105 transition duration-300"
    />
  )
}
        {/* <img
          src={img_url+element.card.info.imageId}
          alt={element.card.info.name}
          className="w-44 h-36 rounded-2xl object-cover shadow-md hover:scale-105 transition duration-300"
        /> */}
       
        

        <button
          className="
          absolute
          left-1/2
          -translate-x-1/2
          -bottom-4
          bg-white
          text-green-600
          font-bold
          px-8
          py-2
          rounded-xl
          shadow-lg
          border
          border-gray-300
          hover:bg-green-50
          hover:shadow-xl
          transition
          duration-300
          "
        onClick={() => {
  dispatch(addItem(element.card.info));

  toast.success("1 item added", {
    duration: 2000,
  });
}}
  >
          ADD
        </button>

      </div>

    </div>
  );
}

export default MenuItem;