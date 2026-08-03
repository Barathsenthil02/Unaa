import { useEffect, useState } from "react";
import Shimmer from "../components/shimmer";
import RestaurantList from "./RestaurantList";
import {resData} from "./mockData"
import Categories from "./Categories";
import HeroSection from "./HeroSection";

let d = resData
let dishes=resData.data.cards[0].card.card.gridElements.infoWithStyle.info
// console.log(d)
let d2 = resData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
// console.log(d2)

function Body() {
  window.scrollTo(0, 0);

  let [data, setData] = useState(null);

  const [cardName,setcardname]=useState([]);

  function getData() {
      setData(d)
    setcardname(d2)
  }

  function search(searchText) {

  if (searchText.trim() === "") {
    setcardname(d2);   // Show all restaurants
    return;
  }

  let result = d2.filter((element) =>
    element.info.name
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  setcardname(result);
}
  function clearSearch() {
  document.getElementById("search").value = "";
  // setcardname();

}

  useEffect(() => {
                  setTimeout(()=>{getData()},500)},
                   [])

  let image = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"

  if (!data) {
    return (<Shimmer/>)

  }
  return ( <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 pb-6">
    <HeroSection search={search} clearSearch={clearSearch}/>
        
        <Categories dishes={dishes}/>
       <RestaurantList
          cardName={cardName}
          image={image}
      />
  
      </div>
    
  )
}

export default Body;