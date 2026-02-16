import React from "react";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const serviceData = [
    {
      img: "/img/f-1.png",
      title: "Trekking & Mountaineering",
      description: "Challenge yourself with our guided mountain treks and climbs.",
    },
    {
      img: "/img/f-4.png",
      title: "Family & Group Trips",
      description: "Fun, safe, and memorable trips for families or groups.",
    },
    {
      img: "/img/f-3.png",
      title: "Mountain Biking & Rafting",
      description: "Thrilling adventure sports with safety and expert guidance.",
    },
  ];

  return (
    <div className="px-6 md:px-20 my-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 underline text-center">
        Our Services
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {serviceData.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default Services;