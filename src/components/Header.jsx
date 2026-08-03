
import { FaHome } from "react-icons/fa";
import { IoIosInformationCircle } from "react-icons/io";
import { TiShoppingCart } from "react-icons/ti";
import { IoCall } from "react-icons/io5";
import logo from "../assets/logo1.png";
import "./css/style.css"
import { Link } from "react-router";
import { useSelector } from "react-redux";
function Header() {
  const cartItems = useSelector((store) => store.cart.items);
  const totalQuantity = cartItems.reduce(
  (total, item) => total + item.quantity,0);
  return (
    <nav className="sticky top-0 z-50 bg-[#0F3D25] shadow-lg  flex justify-between items-center px-10 ">
      

      {/* Logo Section */}
      <div className="flex items-center gap-4">

        <div className="relative group cursor-pointer ml-40">
         <Link to="/home"> <img
            className="w-25 h-25 object-contain hover:scale-110 duration-300"
            src={logo}
            alt="logo"
          />
          </Link>

          {/* Hover Text */}
          
        </div>
        <div>
        <h1
          className="text-white text-6xl font-serif tracking-[8px] ml-13 mt-2"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          UNAA
        </h1>

        <div className="flex items-center justify-center gap-3 mt-1">
          <div className="h-[1px] w-15 bg-lime-500 mb-5" ></div>

          <span className="text-lime-400 text-[10px] tracking-[3px] uppercase mb-5">
            Eat Good, Feel Good
          </span>

          <div className="h-[1px] w-15 bg-lime-500 mb-5"></div>
        </div>
      </div>
         

      </div>

      {/* Navigation */}
      <ul className="flex items-center gap-10 font-semibold text-lg">

        <li>
          <Link
            to="/home"
            className="flex items-center text-white gap-2 hover:text-orange-500"
          >
           <FaHome />
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="flex items-center text-white gap-2 hover:text-orange-500"
          >
            <IoCall />
            Contact
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="flex items-center text-white gap-2 hover:text-orange-500"
          >
            <IoIosInformationCircle />
            About
          </Link>
        </li>

        <li>
          <Link
  to="/cart"
  className="flex items-center text-white gap-2 hover:text-orange-500"
>
  <div className="relative">

    <TiShoppingCart className="text-2xl" />

    {totalQuantity > 0 && (
      <span
        className="
          absolute
          -top-1
          -right-1
          w-4
          h-4
          bg-red-500
          text-white
          text-[10px]
          font-bold
          rounded-full
          flex
          items-center
          justify-center
        "
      >
        {totalQuantity}
      </span>
    )}

  </div>

  <span>Cart</span>
</Link>
        </li>

      </ul>
    </nav>
  )
}

export default Header;