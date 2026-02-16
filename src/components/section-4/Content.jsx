import React from "react";

const Content = () => {
  return (
    <footer className="bg-black text-white py-12">
      
      {/* Section */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-center md:text-left px-4">

        <div>
          <h2 className="text-3xl font-bold mb-4 underline">Photographer</h2>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <img
              src="/img/Man.jpg"
              alt="Man"
              className="w-16 h-16 object-cover rounded-full"
            />
            <div>
              <h6 className="text-white">Panks Thakur</h6>
              <p className="text-gray-400">Photographer</p>
            </div>
          </div>

          <p className="mt-4 text-gray-200">
            The best place to hike during summer
          </p>
        </div>

        {/* section-2 */}
        <div>
          <h2 className="text-3xl font-bold mb-4 underline">Guide</h2>

          <div className="flex items-center gap-4 justify-center md:justify-start">
            <img
              src="/img/weman.jpg"
              alt="Woman"
              className="w-16 h-16 object-cover rounded-full"
            />
            <div>
              <h6 className="text-white">Sunny Leone</h6>
              <p className="text-gray-400">Guide</p>
            </div>
          </div>

          <p className="mt-4 text-gray-200">
            The best place to hike during summer
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4 underline">Trails</h2>

          <p className="text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quam lectus
            velit eget arcu. Elementum erat aliquam duis semper nulla nisl
            porttitor at.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="mt-5">
              <h4 className="text-gray-200">Schulman Grove</h4>
              <p className="text-gray-400">
                Distance : 13 km <br />
                Time: 5h
              </p>
            </div>

            <div className="mt-5">
              <h4 className="text-gray-200">Patriarch Grove</h4>
              <p className="text-gray-400">
                Distance : 9 km <br />
                Time : 3.7h
              </p>
            </div>
          </div>
        </div>

      </div>

      <div>
        <img
          src="/img/footer-bg.png"
          alt="Footer Background"
          className="w-full h-auto object-cover"
        />
      </div>

    </footer>
  );
};

export default Content;
