import React from "react";
import ServiceCard from "./ServiceCard";
import { services } from "./ServiceData";

const Services = () => {
  return (
    <div className="w-full py-20 bg-white">
      
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold">
          Our <span className="text-blue-600">Services</span>
        </h2>
        <p className="text-gray-500 mt-4">
          Discover the best adventure experiences with us
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 px-6 md:px-16">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            title={service.title}
            desc={service.desc}
          />
        ))}
      </div>

    </div>
  );
};

export default Services;
