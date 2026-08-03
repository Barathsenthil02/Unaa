import { Res } from "./resMockData";
import { useParams} from "react-router";
import { FaStar } from "react-icons/fa";
import Menu from "./Menu";
import { useEffect, useState } from "react";
import RestaurantMenuShimmer from "./RestaurantMenuShimmer";

function RestaurantMenu() {
  window.scrollTo(0, 0)
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
  setTimeout(() => {
    setLoading(false)}, 500);
}, []);

  const resDetails = Res.filter(
    (element) => element.data.cards[2].card.card.info.id == id
  );
// console.log(resDetails)
  const info = resDetails[0].data.cards[2].card.card.info;
  // console.log(info)
  const offers =
    resDetails[0].data.cards[3].card.card.gridElements.infoWithStyle.offers;
    // console.log(offers)

  const img_url ="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

if (loading) {
  return <RestaurantMenuShimmer />;
}
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-12 px-6">

      <div className="max-w-4xl mx-auto py-8 px-4">

        {/* Breadcrumb */}

        <p className="text-sm text-gray-500 mb-6">
          Home /
          <span className="mx-2">Coimbatore</span>/
          <span className="font-semibold text-gray-800 ml-2">
            {info.name}
          </span>
        </p>

        {/* Restaurant Name */}

        <h1 className="text-[42px] font-extrabold tracking-tight mb-8">
          {info.name}
        </h1>

   

        {/* Rating Card */}

        <div className="bg-white rounded-[30px] border border-gray-300 shadow-[0_18px_30px_rgba(0,0,0,0.15)] px-10 py-8">

          {/* Rating */}

          <div className="flex items-center gap-3 text-[20px] font-bold">

            <div className="bg-green-600 w-6 h-6 rounded-full flex justify-center items-center text-white">

              <FaStar className="text-[10px]" />

            </div>

            <span>

              {info.resAvgRating}

              {" "}

              ({info.totalRatingsString})

            </span>

            <span>{info.costForTwoMessage}</span>

          </div>

          {/* Cuisine */}

          <p className="text-[#ff5200] underline font-bold mt-5">

            {info.cuisines.join(", ")}

          </p>

          {/* Outlet */}

          <div className="mt-7 flex">

            {/* Timeline */}

            <div className="flex flex-col items-center mr-5">

              <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>

              <div className="w-[2px] h-8 bg-gray-300"></div>

              <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>

            </div>

            <div>

              <p className="text-[18px]">

                <span className="font-bold">
                  Outlet
                </span>

                <span className="text-gray-500 ml-3">

                  {info.areaName}

                </span>

              </p>

              <p className="font-bold text-[18px] mt-4">

                {info.sla.slaString.toLowerCase()}

              </p>

            </div>

          </div>

        </div>

        {/* Deals */}

        <h1 className="text-[34px] font-extrabold mt-12 mb-8">

          Deals for you

        </h1>
                {/* Offers */}

        <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar">

          {offers.map((offer) => (

            <div
              key={offer.info.offerIds?.[0]}
              className="min-w-[320px] border border-gray-300 rounded-2xl px-5 py-4 flex items-center gap-4 bg-white hover:shadow-lg transition duration-300"
            >

              <img
                src={img_url + offer.info.offerLogo}
                alt="offer"
                className="w-12 h-12 object-contain"
              />

              <div>

                <h2 className="font-bold text-lg">
                  {offer.info.header}
                </h2>

                <p className="text-sm text-gray-500">
                  {offer.info.description}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* MENU */}

        <Menu
          resDetails={resDetails}
          img_url={img_url}
        />

      </div>

    </div>
  );
}

export default RestaurantMenu;