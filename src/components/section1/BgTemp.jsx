import React from "react";

const Bg = () => {
  return (
    <div className="h-screen relative bg-[url('/img/mountains.png')] bg-center bg-cover">

      <img
        src="/img/img2.png"
        alt="img2"
        className="absolute top-[16%] left-[14%] w-60 sm:w-80 md:w-96"
      />

      <img
        src="/img/img1.png"
        alt="img1"
        className="absolute top-[25%] right-[55%] w-20 sm:w-32   md:w-40 "
      />

      <img
        src="/img/img3.png"
        alt="img3"
        className="absolute bottom-10 right-10 w-64"
      />
    </div>
  );
};

export default Bg;
