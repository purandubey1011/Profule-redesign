import React from "react";
import {
  PiRobotBold,
  PiCirclesThreePlusBold,
  PiThermometerHotBold,
  PiCoffeeBold,
  PiSparkleBold,
  PiCreditCardBold,
} from "react-icons/pi";

const features = [
  {
    icon: <PiRobotBold />,
    title: "AI-Automated Experience",
    desc: "A fully automated vending system designed to make protein consumption faster and easier.",
  },
  {
    icon: <PiCirclesThreePlusBold />,
    title: "Multiple Flavour Options",
    desc: "Offer users a variety of protein flavours without needing manual preparation.",
  },
  {
    icon: <PiThermometerHotBold />,
    title: "Hot & Cold Water Dispensing",
    desc: "Built to support both hot and cold protein shake preferences.",
  },
  {
    icon: <PiCoffeeBold />,
    title: "Automatic Cup Dispensing",
    desc: "Premium ProFuel cups are dispensed directly through the machine for a seamless experience.",
  },
  {
    icon: <PiSparkleBold />,
    title: "Self-Cleaning System",
    desc: "Designed for cleaner operation and easier maintenance.",
  },
  {
    icon: <PiCreditCardBold />,
    title: "Cash & Digital Payment Support",
    desc: "Flexible payment options for today’s users.",
  },
];

const SmarterProtein = () => {
  return (
    <section className="relative overflow-hidden bg-black px-[5vw] py-[3vw] text-white border-t-[.02px] border-[#eeeeee]">
      <div className="mx-auto max-w-[90rem]">
        <div className="text-center">
          <p className="text-base font-medium text-white/75">
            Built For Modern Spaces
          </p>

          <h2 className="mt-3 text-4xl font-bold uppercase leading-tight tracking-tight text-[#9cff2e] md:text-5xl">
            A Smarter Way To Serve Protein
          </h2>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-5">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex min-h-[18rem] w-[12.5rem] flex-col items-center justify-start rounded-2xl border border-white/10 bg-[#2b2b2b] px-5 py-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#9cff2e] text-5xl text-[#9cff2e]">
                {item.icon}
              </div>

              <h3 className="mt-6 min-h-[3rem] text-sm font-black uppercase leading-tight text-[#9cff2e]">
                {item.title}
              </h3>

              <p className="mt-3 text-[0.62rem] font-medium uppercase leading-relaxed text-white/70">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmarterProtein;