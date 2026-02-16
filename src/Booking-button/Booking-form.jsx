import React, { useState } from "react";

const BookingForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    onSuccess(formData.name);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
    >
      <h2 className="text-2xl font-bold text-center">Book Now</h2>

      <input type="text" name="name" placeholder="Full Name"
        value={formData.name} onChange={handleChange} required
        className="w-full border p-2 rounded" />

      <input type="email" name="email" placeholder="Email Address"
        value={formData.email} onChange={handleChange} required
        className="w-full border p-2 rounded" />

      <input type="tel" name="phone" placeholder="Phone Number"
        value={formData.phone} onChange={handleChange} required
        className="w-full border p-2 rounded" />

      <input type="date" name="date"
        value={formData.date} onChange={handleChange} required
        className="w-full border p-2 rounded" />

      <textarea name="message" placeholder="Additional Message"
        value={formData.message} onChange={handleChange}
        className="w-full border p-2 rounded" />

      <button type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
        Submit Booking
      </button>
    </form>
  );
};

export default BookingForm;
