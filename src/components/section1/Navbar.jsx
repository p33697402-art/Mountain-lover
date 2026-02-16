import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className=" top-0 right-0 w-full flex justify-end px-6 py-4 z-50">
      <div className="hidden md:flex items-center gap-6">
        <Link to="/" className="hover:text-blue-500">
          Home
        </Link>
        <Link to="/about" className="hover:text-blue-500">
          About
        </Link>
        <Link to="/services" className="hover:text-blue-500">
          Service
        </Link>
        <Link to="/booking">
          <Button text="Book Now" />
        </Link>
      </div>
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
          {isOpen ? "X" : "☰"}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-16 right-6 shadow-md p-4 flex flex-col gap-3 md:hidden">
          <Link to="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link to="/services" onClick={() => setIsOpen(false)}>
            Service
          </Link>
          <Button text="Book Now" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
