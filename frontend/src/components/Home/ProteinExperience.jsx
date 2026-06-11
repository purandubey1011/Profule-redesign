import React from "react";
import { PiBroadcastBold, PiDropBold } from "react-icons/pi";

const cupImg = "/home/protein/cup.png"; // replace with real cup image path

const ProteinExperience = () => {
  const points = [
    {
      icon: <PiBroadcastBold />,
      text: "Automated Dispensing",
    },
    {
      icon: <PiDropBold />,
      text: "Multiple Protein Flavours",
    },
    {
      icon: <PiBroadcastBold />,
      text: "Hot & Cold Water Options",
    },
    {
      icon: <PiDropBold />,
      text: "Smart, Clean, and Fast Experience",
    },
  ];

  return (
    <section className="relative z-40 -mt-px overflow-visible bg-[#fff] px-[80px] pt-[40px] pb-[200px]">
      <div className="mx-auto flex max-w-full items-center justify-between gap-10">
        {/* Left Content */}
        <div className="relative z-10 w-[48%]">
          <h2 className="max-w-[610px] text-[42px] font-medium leading-[1.15] tracking-[-1px] text-black">
            India’s next-generation
            <br />
            protein vending experience.
          </h2>

          <div className="mt-16 flex flex-col gap-6">
            {points.map((item, index) => (
              <div key={index} className="flex items-center gap-5">
                <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[4px] bg-black text-[22px] text-[#8cff12]">
                  {item.icon}
                </div>

                <p className="text-[23px] font-bold leading-none text-black">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

       {/* Right Cup */}
<div className="relative z-20 w-[52%]">
  <img
    src={cupImg}
    alt="Profuel Cup"
    className="
      absolute
      right-0
      top-[-360px]
      z-[150]
      w-[520px]
      rotate-[-8deg]
      object-contain
      drop-shadow-2xl
    "
  />
</div>
      </div>
    </section>
  );
};

export default ProteinExperience;
