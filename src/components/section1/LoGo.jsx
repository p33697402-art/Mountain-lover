import React from "react";

const Logo = () => {
  return (
    <div className="absolute top-4 left-6 md:left-16 flex items-center gap-3">

      <div className="w-12 h-12 md:w-16 md:h-16 bg-[url('/img/logo.png')] bg-contain bg-no-repeat bg-center" />

      <div className="leading-tight">
        <span className="text-lg md:text-xl tracking-wide">
          HIGH <span className="font-bold">PEAKS</span>
        </span>

        <p className="text-xs md:text-sm text-gray-600 ml-1">
          sports and nature
        </p>
      </div>

    </div>
  );
};

export default Logo;
