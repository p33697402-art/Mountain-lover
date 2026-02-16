 import React from "react";

const Background = ({ image, children }) => {
  return (
    <div
      className="w-full bg-cover bg-center relative"
      style={{
        height: "1500px",                   
        backgroundImage: `url(${image})`,  
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {children}  
    </div>
  );
};

export default Background;
