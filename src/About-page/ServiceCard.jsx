import React from "react";

const ServiceCard = ({ img, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-2 text-center">
      <img
        src={img}
        alt={title}
        className="w-full h-auto object-cover rounded mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default ServiceCard;