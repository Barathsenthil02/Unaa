
import { useState } from "react";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import MenuItem from "./MenuItem";
import playStore from "../assets/play_store.avif"
import appStore from "../assets/app_store.avif"

function Menu({ resDetails, img_url }) {
  let MenuCards = resDetails[0].data.cards[4].groupedCard.cardGroupMap.REGULAR.cards;
   console.log(MenuCards)

  // Multiple sections can stay open
  const [openIndex, setOpenIndex] = useState([0]);

  const toggleCategory = (index) => {
    if (openIndex.includes(index)) {
      setOpenIndex(openIndex.filter((item) => item !== index));
    } else {
      setOpenIndex([...openIndex, index]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10">
      <h1 className="text-2 font-bold text-center my-10 tracking-widest text-gray-400">
      ༺ MENU ༻
      </h1>

      {MenuCards.filter((Menu) => Menu?.card?.card?.title).map(
        (Menu, index) => (
          <div
            key={Menu?.card?.card?.title}
            className="mb-8 border-b-8 border-gray-100"
          >
            {/* Heading */}

            <div
              onClick={() => toggleCategory(index)}
              className="flex justify-between items-center cursor-pointer py-5"
            >
              <h1 className="text-2xl font-bold">
                {Menu?.card?.card?.title} (
                {Menu?.card?.card?.itemCards?.length ||
                  Menu?.card?.card?.categories?.length}
                )
              </h1>

              {openIndex.includes(index) ? (
                <IoChevronUp className="text-3xl" />
              ) : (
                <IoChevronDown className="text-3xl" />
              )}
            </div>

            {/* Items */}

            {openIndex.includes(index) && (
              <div>
                {Menu.card.card.itemCards ? (
                  Menu.card.card.itemCards.map((element) => (
                    <MenuItem
                      key={element.card.info.id}
                      element={element}
                      img_url={img_url}
                    />
                  ))
                ) : (
                  Menu?.card?.card?.categories.map(
                    (element, categoryIndex) => (
                      <div key={categoryIndex}>
                        <h2 className="text-xl font-bold mt-6 mb-4">
                          {element.title}
                        </h2>

                        {element.itemCards.map((element) => (
                          <MenuItem
                            key={element.card.info.id}
                            element={element}
                            img_url={img_url}
                          />
                        ))}
                      </div>
                    )
                  )
                )}
              </div>
             
            )}

          </div>  
        )
      )}
      <div className="max-w-5xl mx-auto mt-10 bg-gray-100 p-8 rounded-lg">

  {/* FSSAI */}
  <div className="flex items-center gap-4">
    <img
      src={img_url + MenuCards[MenuCards.length - 2].card.card.imageId}
      alt="FSSAI"
      className="w-16"
    />

    <span className="text-gray-500 text-lg">
      {MenuCards[MenuCards.length - 2].card.card.text[0]}
    </span>
  </div>

  <hr className="my-5 border-gray-300" />

  {/* Restaurant Details */}
  <div>
    <h2 className="text-2xl font-bold text-gray-800">
      {MenuCards[MenuCards.length - 1].card.card.name}
    </h2>

    <p className="text-gray-600 text-lg">
      (Outlet: {MenuCards[MenuCards.length - 1].card.card.area})
    </p>

    <p className="text-gray-500 mt-3">
      {MenuCards[MenuCards.length - 1].card.card.completeAddress}
    </p>
  </div>

  <hr className="my-8 border-gray-300" />

  {/* Download App */}
  <div className="flex flex-col items-center">

    <h3 className="text-2xl font-bold text-gray-900 mb-6">
      For better experience, download the Swiggy app now
    </h3>

    <div className="flex gap-6">
      <img
        src={playStore}
        alt="Google Play"
        className="w-56 cursor-pointer hover:scale-105 transition duration-300"
      />

      <img
        src={appStore}
        alt="App Store"
        className="w-56 cursor-pointer hover:scale-105 transition duration-300"
      />
    </div>

  </div>

</div>
    </div>
  );
}

export default Menu;