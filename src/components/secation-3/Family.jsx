import React from "react";
import Bike from "./Bike";

const Famly = () => {
  return (
    <div className="flex flex-wrap justify-center gap-8 py-16 bg-black text-white">
      <Bike img="/img/f-1.png" title="Trekking/Mountaineering" />
      <Bike img="/img/f-4.png" title="Family Trekking" />
      <Bike img="/img/f-3.png" title="Bike Trekking" />
    </div>
  );
};

export default Famly;
