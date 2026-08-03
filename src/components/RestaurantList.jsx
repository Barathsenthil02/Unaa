import { Link } from "react-router";

function RestaurantList({cardName,image}){
    return(
        
         <div className="flex flex-wrap justify-center gap-8 mt-5">
          {cardName.length === 0 ? (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-red-500">
        😔 No Restaurants Found
      </h1>

      <p className="text-gray-600 mt-2">
        Try searching for another restaurant.
      </p>
    </div>
  ) : (cardName.map((restaurant) =>
          (<Link key={restaurant.info.id} to={`/restaurant/${restaurant.info.id}`}>
            <div className=" w-[300px] rounded-lg overflow-hidden transition-all duration-300
     hover:-translate-y-2 hover:shadow-xl" key={restaurant.info.id}>
              <img className="w-full h-[250px] object-cover transition-transform duration-300 
              hover:scale-105" src={image + restaurant.info.cloudinaryImageId} style={{width:300,height:250}} />
              <h2 className="text-xl font-bold p-2  overflow-hidden whitespace-nowrap text-ellipsis">{restaurant.info.name}</h2>
              <p className="px-2">{restaurant.info.areaName}</p>
              <p className="px-2 pb-2">⭐{restaurant.info.avgRating}</p>
            </div>
          </Link>
        ))
          )}
        </div>
       
    )
}

export default RestaurantList;
