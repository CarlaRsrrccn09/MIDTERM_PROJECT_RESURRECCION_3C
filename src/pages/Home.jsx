import React from "react";

function Home() {
  return (
    <section className="relative flex flex-col justify-center h-[calc(100vh-72px)] px-8 pt-4 pb-0 bg-gradient-to-b from-[#f5ead6] to-[#f0e5d0]">

      {/* Background Text */}
      <h1 className="absolute top-[20%] left-[370px] text-[160px] font-bold text-black/10 font-dancing">
        Hi,
      </h1>

      <h1 className="absolute top-[20%] right-[250px] text-[160px] font-bold text-black/10 font-dancing">
        there
      </h1>

      {/* Profile */}
      <div className="flex justify-center items-center z-0">
        <img
          src="/images/profile.png"
          alt="Carla"
          className="w-[450px] max-h-[80vh] object-cover rounded-b-[30px]"
        />
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-4 left-14 right-14 z-20 flex justify-between items-end">
        <div>
          <h1 className="text-[72px] font-extrabold font-inter leading-tight">I AM</h1>
          <h1 className="text-[110px] font-extrabold -mt-6 font-inter leading-tight">CARLA</h1>
        </div>

        <div className="text-right transform -translate-y-6">
          <p className="text-sm text-gray-500 leading-tight mb-1">
            BSIT 3RD YEAR STUDENT
          </p>
          <h2 className="text-[65px] font-extrabold leading-tight">
            ASPIRING WEB <br /> DEVELOPER
          </h2>
        </div>
      </div>

    </section>
  );
}

export default Home;