import React, { useState } from "react";
import BookingForm from "./Booking-form";
import SuccessMessage from "./Success";


const Booking = () => {
  const [submitted, setSubmitted] = useState(false);
  const [userName, setUserName] = useState("");

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      {!submitted ? (
        <BookingForm
          onSuccess={(name) => {
            setUserName(name);
            setSubmitted(true);
          }}
        />
      ) : (
        <SuccessMessage name={userName} />
      )}
    </div>
  );
};

export default Booking;
