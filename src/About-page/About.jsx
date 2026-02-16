import React from "react";
import { Link } from "react-router-dom";
import AboutIntro from "./AboutIntro";
import Mission from "./Mission";
import Services from "./Services";
import Team from "./Team";
import ServiceCard from "./ServiceCard";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AboutIntro />
      <Mission />
      <Services />
      <Team />
      <ServiceCard img="https://cdn.pixabay.com/photo/2016/09/19/22/46/lake-1681485_1280.jpg" title="Trekking & Mountaineering" description="Challenge yourself with our guided mountain treks and climbs." />
      
      <div className="text-center md:text-left px-6 md:px-20 mb-20">
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default About;