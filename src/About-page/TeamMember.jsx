import React from "react";

const TeamMember = ({ img, name, role }) => {
  return (
    <div className="text-center">
      <img
        src={img}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto mb-3 shadow-lg"
      />
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-gray-500">{role}</p>
    </div>
  );
};

export default TeamMember;