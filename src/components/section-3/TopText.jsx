import React from "react";

const Toptext = ({ title }) => {
  return (
    <div className="text-white text-center pt-20 px-5">
      <h1 className="text-4xl md:text-6xl font-bold underline">{title}</h1>
      <p className="mt-8 text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />
        Tellus tincidunt donec commodo scelerisque quis leo, egestas amet.
      </p>

      <div className="flex justify-center flex-wrap gap-12 mt-20">
        <div className="flex flex-col items-center group cursor-pointer">
          <div className="overflow-hidden rounded-full border-2 border-dashed border-gray-200 p-2">
            <img
              src="/img/f-1.png"
              alt="Trekking"
              className="w-60 h-60 object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="mt-5 text-xl font-semibold">
            Trekking / Mountaineering
          </h3>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="overflow-hidden rounded-full border-2 border-dashed border-gray-200 p-2">
            <img
              src="/img/f-4.png"
              alt="Camping"
              className="w-60 h-60 object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="mt-5 text-xl font-semibold">Family/Group Tour</h3>
           
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="overflow-hidden rounded-full border-2 border-dashed border-gray-200 p-2">
            <img
              src="/img/f-3.png"
              alt="Adventure"
              className="w-60 h-60 object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="mt-5 text-xl font-semibold">Mountain Biking/Rafting</h3>
        </div>
      </div>
    </div>
  );
};

export default Toptext;
