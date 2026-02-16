import React from "react";

const SuccessMessage = ({ name }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg text-center">
      <h2 className="text-2xl font-bold text-green-600">
        Booking Submitted Successfully ✅
      </h2>
      <p className="mt-4">Thank you, {name}!</p>
    </div>
  );
};

export default SuccessMessage;
