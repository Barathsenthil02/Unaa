import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
} from "../context/cartSlice";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";
import NoImage from "../assets/No_Image_Available.jpg";

function Cart() {
  window.scrollTo(0, 0)
  const cartItems = useSelector((store) => store.cart.items);

  const dispatch = useDispatch();
  const img_url ="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

  const subtotal = cartItems.reduce((total, item) => {
    return (
      total +
      Math.round((item.defaultPrice || item.price) / 100) * item.quantity
    );
  }, 0);

  const deliveryCharge = cartItems.length > 0 ? 40 : 0;

  const gst = Math.round(subtotal * 0.05);

  const grandTotal = subtotal + deliveryCharge + gst;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-12 px-6">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Cart
        </h1>

        {cartItems.length > 0 && (
          <button
            onClick={() => dispatch(clearCart())}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Clear Cart
          </button>
        )}

      </div>

      {cartItems.length === 0 ? (

        <div className="text-center mt-24">

  <h2 className="text-4xl font-bold">
    Your Cart is Empty
  </h2>

  <p className="text-gray-500 mt-3 mb-8">
    Looks like you haven't added any delicious items yet.
  </p>

  <Link to="/home">
    <button
      className="
        bg-[#0F3D25]
        hover:bg-[#14532D]
        text-white
        font-bold
        text-lg
        px-8
        py-3
        rounded-xl
        shadow-lg
        transition-all
        duration-300
        hover:scale-105
      "
    >
      Browse Menu
    </button>
  </Link>

</div>

      ) : (

        <>

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="flex justify-between items-center bg-white shadow-lg rounded-2xl p-6 mb-6"
            >

              {/* Left */}

             <div className="flex items-center gap-5">

  {/* <img
    src={img_url + item.imageId}
    alt={item.name}
    className="w-28 h-28 rounded-2xl object-cover shadow-md"
  /> */}
    {
   item.imageId !== undefined &&
    item.imageId !== null ? (
      <img
        src={img_url + item.imageId}
        alt={item.name}
        className="w-28 h-28 rounded-2xl object-cover shadow-md"
      />
    ) : (
      <img
        src={NoImage}
        alt="No Image"
        className="w-28 h-28 rounded-2xl object-cover shadow-md"
      />
    )
  }

  <div>

    <h2 className="text-2xl font-bold">
      {item.name}
    </h2>

    {item.ratings?.aggregatedRating?.rating && (
      <div className="flex items-center gap-2 mt-2">

        <span className="text-green-600 text-lg"><FaStar className="text-green-600" /></span>

        <span className="font-semibold text-green-700">
          {item.ratings.aggregatedRating.rating}
        </span>

        <span className="text-gray-500">
          ({item.ratings.aggregatedRating.ratingCountV2})
        </span>

      </div>
    )}

    <p className="text-lg text-green-700 mt-2 font-semibold">
      ₹{Math.round((item.defaultPrice || item.price) / 100)}
    </p>

  </div>

</div>

              {/* Right */}

              <div className="flex flex-col items-end">

  <div className="flex items-center gap-6">

    <div className="flex items-center border rounded-lg overflow-hidden">

      <button
        onClick={() => dispatch(decreaseQuantity(item.id))}
        className="px-4 py-2 text-xl hover:bg-gray-100"
      >
        -
      </button>

      <span className="px-5 font-bold">
        {item.quantity}
      </span>

      <button
        onClick={() => dispatch(increaseQuantity(item.id))}
        className="px-4 py-2 text-xl hover:bg-gray-100"
      >
        +
      </button>

    </div>

    <button
      onClick={() => dispatch(removeItem(item.id))}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
    >
      Remove
    </button>

  </div>

  {/* Item Total */}
  <p className="mt-3 text-lg font-bold text-green-700">
    Total : ₹
    {Math.round((item.defaultPrice || item.price) / 100) * item.quantity}
  </p>

</div>
            </div>

          ))}

          {/* Bill Details */}

          <div className="bg-gray-100 rounded-2xl p-8 mt-10">

            <h2 className="text-3xl font-bold mb-6">
              Bill Details
            </h2>

            <div className="flex justify-between text-xl mb-3">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between text-xl mb-3">
              <span>Delivery Charge</span>
              <span>₹{deliveryCharge}</span>
            </div>

            <div className="flex justify-between text-xl mb-5">
              <span>GST (5%)</span>
              <span>₹{gst}</span>
            </div>

            <hr />

            <div className="flex justify-between text-3xl font-bold mt-5 text-green-700">
              <span>To Pay</span>
              <span>₹{grandTotal}</span>
            </div>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;