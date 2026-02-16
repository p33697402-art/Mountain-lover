import React from "react";

const BackgroundImage = () => {
  return (
    <div className="h-screen w-full bg-[url('/img/pink.png')] bg-cover bg-center relative">
      <img
        src="/img/man-with-mountain.png"
        alt="Man"
        className="absolute bottom-0 right-0 w-96"
      />

      <img
        src="/img/mountain-bottom.png"
        alt="mount-bottom"
        className="absolute bottom-0 left-0 w-full"
      />

      <img
        src="/img/img1.png"
        alt="crow"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-32"
      />
    </div>
  );
};

export default BackgroundImage;
