import { FaSearch } from "react-icons/fa";
import background from "../assets/background_1.png";
import { MdClear } from "react-icons/md";
import { useState } from "react";

function HeroSection({search}) {
  const [searchText,setSearchText]=useState('')
  return (
    <div
      className="relative w-full h-[600px] bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/5"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">

        <h1 className="text-6xl font-extrabold text-white drop-shadow-lg">
          Discover Delicious Food
        </h1>

        <p className="mt-5 text-2xl text-gray-100">
          Order from your favourite restaurants anytime.
        </p>

        {/* Search */}
        <div className="mt-10 flex w-[720px] overflow-hidden rounded-xl bg-white shadow-2xl">

          <input
            type="text"
            id="search"
            value={searchText}
            onChange={(e) => 
              {
                setSearchText(e.target.value) 
                // search(e.target.value);
              }
            }
            placeholder="Search restaurants..."
            className="flex-1 px-6 py-5 text-lg outline-none text-black"
          />
         {searchText && (
  <button
    onClick={() => {
      setSearchText("");
       search(""); 
    }}
    className="px-3 text-gray-500 transition-all duration-300 hover:scale-115"
  >
    <MdClear size={22} />
  </button>
)}

          <button
            onClick={() => search(searchText)}
            className="bg-green-600 hover:bg-green-700 px-8 text-white transition duration-300 hover:scale-105 active:scale-95"
          >
            <FaSearch size={26} />
          </button>

        </div>

      </div>

      {/* Bottom Curve */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-24"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,64 C360,140 1080,0 1440,64 L1440,120 L0,120 Z"
          />
        </svg>
      </div>
    </div>
  );
}

export default HeroSection;