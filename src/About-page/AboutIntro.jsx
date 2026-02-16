import React from "react";

const AboutIntro = () => {
  return (
    <div className=" from-blue-500 to-indigo-600 text-black py-20 px-6 md:px-20 rounded-b-3xl shadow-lg mb-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center md:text-left">
        Welcome to High Peaks
      </h1>
      <p className="text-lg md:text-xl max-w-3xl mx-auto md:mx-0 text-center md:text-left">
        At High Peaks, we strive to bring you closer to nature with
        unforgettable adventures. Whether you love trekking, biking, or family
        trips, our dedicated team ensures a safe and thrilling experience.
        Explore, discover, and create memories that last a lifetime.
      </p>
      <img
        src="https://media.istockphoto.com/id/1453838542/photo/last-light-on-mount-sneffels.jpg?s=612x612&w=0&k=20&c=IBOZYpAjhV5hFEL8yKYmY2ZCyCaGEOrXR5VZI13NMRI="
        alt="view"
        className="w-full h-auto object-cover rounded-lg mt-10 shadow-lg "
      />
    </div>
  );
};

export default AboutIntro;