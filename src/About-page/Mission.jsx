import React from "react";

const Mission = () => {
  return (
    <div className="md:flex md:items-center md:gap-12 my-20 px-6 md:px-20">
      <div className="md:w-1/2 mb-8 md:mb-0">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 underline">
          Our Mission
        </h2>
        <p className="text-gray-700 text-lg md:text-xl">
          Our mission is simple: connect people with nature while providing a safe,
          guided, and memorable adventure experience. Every trek, biking session,
          or family trip is designed to challenge and inspire, leaving you with
          lasting memories and a renewed love for the outdoors.
        </p>
      </div>
      <div className="md:w-1/2">
        <img
          src="https://media.istockphoto.com/id/1443409611/photo/man-on-stone-on-the-hill-and-beautiful-mountains-in-haze-at-colorful-sunset-in-autumn.jpg?s=612x612&w=0&k=20&c=dcyDpPqlhCWMZYgqgHSrJZdoaH_ARrlgkpUcARp1_GU="
          alt="Mission"
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default Mission;