import React, { useState, useEffect } from "react";
import Cards from "./Cards";
import Shimmer from "./Shimmer";

const Swiggy = () => {
  const [restaurantData, setRestaurantData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=23.25050&lng=77.40650&restaurantId=722266&query=Noodles&submitAction=ENTER&source=collection",
        );

        const data = await response.json();

        console.log(data);

        setRestaurantData(
          data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]
            ?.card?.card?.itemCards,
        );
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  //restaurantData[1]?.card?.info?.name
  //<li>{cards?.card?.info?.name}</li>

  return (
    <>
      <div className="title">
        <a href="/">
          <img
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"
            alt="Swiggy Logo"
            height={70}
          />
        </a>
      </div>
      {restaurantData.length == 0 ?
      <Shimmer /> :
      <div className="cards">
        {restaurantData.map((cards) => (
          <Cards key={cards?.card?.info?.id} cardData={cards} />
        ))}
      </div>}
    </>
  );
};

export default Swiggy;
