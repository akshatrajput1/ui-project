import React from "react";
import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 bg-red-400 rounded-4xl overflow-hidden relative">
      <div className="relative w-fit h-full">
        <img className="h-full w-full object-cover" src={props.img} alt="" />
        <div className="absolute inset-0 bg-white/20 backdrop-blur-xs rounded-xl"></div>
      </div>
      <RightCardContent id={props.id} tag={props.tag} intro={props.intro} />
    </div>
  );
};

export default RightCard;
