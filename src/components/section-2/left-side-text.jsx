import React from "react";

const LeftSideText = () => {
  return (
    <div className="flex flex-col max-w-xl px-4 sm:px-0">

      <h2>
        <span className="block font-bold text-3xl sm:text-4xl md:text-5xl">
          Hiking The
        </span>
        <span className="block font-bold underline text-3xl sm:text-4xl md:text-5xl">
          Ancient Pine Forest
        </span>
      </h2>

      <div className="mt-8 flex flex-wrap gap-4 text-sm sm:text-base">
        
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
          </svg>
          <span>3,420m (11,188ft)</span>
        </div>

        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
            <circle cx="12" cy="12" r="2" />
            <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
          </svg>
          <span>37°23'8.42''N 118°10'43.91''E</span>
        </div>

      </div>

      <div className="flex items-center gap-2 mt-4 text-sm sm:text-base">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>Inyo National Forest</span>
      </div>

      <p className="mt-6 text-sm sm:text-base text-gray-700 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam turpis odio
        integer vitae porta mattis. Vel, blandit enim diam est. Aliquam,
        lobortis dui neque nisl quis pellentesque porttitor. A nulla eget sed
        pellentesque nisl semper elit enim. Felis at tincidunt consequat mattis
        egestas sapien.
      </p>

    </div>
  );
};

export default LeftSideText;
