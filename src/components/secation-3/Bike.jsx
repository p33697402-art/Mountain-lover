import React from "react";

const Bike = ({ img, title }) => {
  return (
    <div className="text-center flex flex-col items-center">
      <img
        src={img}
        alt={title}
        className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-2 border-dashed border-gray-300 p-2"
      />
      <h4 className="mt-3 text-lg">{title}</h4>
    </div>
  );
};

export default Bike;
