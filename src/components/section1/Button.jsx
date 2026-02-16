import React from "react";

const Button = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-md transition duration-300"
    >
      {text}
    </button>
  );
};

export default Button;
