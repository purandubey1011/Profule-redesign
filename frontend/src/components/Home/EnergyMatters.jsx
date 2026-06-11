import React from "react";

const leftImg = "/home/energy/img1.png";
const centerImg = "/home/energy/img2.png";
const rightImg = "/home/energy/img3.png";

const EnergyMatters = () => {
  return (
    <section className="relative overflow-hidden bg-black px-[6vw] py-[7vw] text-white">
      <div className="mx-auto max-w-[90rem] text-center">
        <p className="text-xl font-black uppercase text-[#caff8a]">
          Made For Places
        </p>

        <h2 className="mt-5 text-5xl font-black uppercase leading-none tracking-tight text-[#d7ff9a] md:text-6xl lg:text-7xl">
          Where{" "}
          <span className="text-transparent [-webkit-text-stroke:1px_#6cff1a]">
            Energy
          </span>{" "}
          Matters
        </h2>

        <div className="mt-24 flex items-center justify-center gap-[5vw]">
          {/* Left */}
          <div className="relative h-[20rem] w-[16rem] overflow-hidden rounded-[2rem] opacity-45">
            <img
              src={leftImg}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Center */}
          <div className="relative h-[23rem] w-[18rem] rounded-[2rem] border border-white/70 shadow-[0_0_5rem_rgba(140,255,18,0.55)]">
            <img
              src={centerImg}
              alt=""
              className="h-full w-full rounded-[2rem] object-cover"
            />
          </div>

          {/* Right */}
          <div className="relative h-[20rem] w-[16rem] overflow-hidden rounded-[2rem] opacity-45">
            <img
              src={rightImg}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnergyMatters;