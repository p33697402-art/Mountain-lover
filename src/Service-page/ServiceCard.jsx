import React from "react";

const ServiceCard = ({ icon, title, desc }) => {
  return (
    <div className="bg-gray-100 p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 text-center">
      
      <div className="text-blue-600 mb-4 flex justify-center">
        {icon}
      </div>

      <h3 className="text-xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-gray-600 text-sm">
        {desc}
      </p>

      <button className="mt-5 bg-black text-white px-5 py-2 rounded-md hover:bg-gray-800 transition">
        Learn More
      </button>

    </div>
  );
};

export default ServiceCard;
