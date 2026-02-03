import React,{useState} from "react";

const Cards = ({ cardData }) => {
  console.log(cardData);
  const [description,setDescription] = useState(cardData?.card?.info?.description.slice(0,120)+"...");

  function expandDescriptionHandler(){
    setDescription(cardData?.card?.info?.description);
  };
  //{cardData?.card?.info?.name}
  return (
    <div className="card">
      <img
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
          cardData?.card?.info?.imageId
        }
        alt="recipe image"
        className="recipeImage"
      />
      <h4 className="rating">
        Rating: {cardData?.card?.info?.ratings?.aggregatedRating?.rating}⭐️
      </h4>
      <h2 className="recipeTitle">{cardData?.card?.info?.name}</h2>
      <h3 className="recipeDesc" onClick={expandDescriptionHandler}>{description}</h3>
    </div>
  );
};

export default Cards;
