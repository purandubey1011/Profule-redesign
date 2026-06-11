import React from "react";

const MovementSection = () => {
  return (
    <section className="relative min-h-[47rem] w-full overflow-hidden bg-black text-white">
      {/* Left Text */}
      <div className="relative z-30 ml-[12vw] pt-[4.5rem]">
        <h2 className="text-[clamp(5rem,5vw,4.8rem)] font-bold uppercase leading-[1.08] tracking-[-0.04em]">
          <span className="block">Not Just A</span>
          <span className="block">Machine.</span>
          <span className="block text-[#A8FF2E]">A Movement.</span>
        </h2>

        <p className="mt-[2.4rem] text-[clamp(1.7rem,1.7vw,1.6rem)] font-normal uppercase leading-[1.3] text-white/85">
          Fuel Better. Live Faster.
          <br />
          Perform Stronger.
        </p>
      </div>

      {/* Machine */}
      <img
        src="/home/machine/machine.png"
        alt="ProFuel machine"
        className="absolute right-[10vw] top-[-2rem] z-50 w-[36vw] object-contain"
      />

      {/* Green Strip */}
      <div className="absolute bottom-[8rem] left-[-8vw] z-30 w-[125vw] rotate-[4.5deg] bg-[#8DDB20] py-[0.9rem]">
        <p className="whitespace-nowrap text-[clamp(0.9rem,1.3vw,1.1rem)] font-medium uppercase tracking-[0.02em] text-white">
          ENERGY. ANYTIME. ANYWHERE&nbsp;&nbsp; ENERGY. ANYTIME. ANYWHERE&nbsp;&nbsp;
          ENERGY. ANYTIME. ANYWHERE&nbsp;&nbsp; ENERGY. ANYTIME. ANYWHERE&nbsp;&nbsp;
          ENERGY. ANYTIME. ANYWHERE&nbsp;&nbsp; ENERGY. ANYTIME. ANYWHERE&nbsp;&nbsp;
        </p>
      </div>

      {/* White Strip */}
      <div className="absolute bottom-[8rem] left-[-8vw] z-20 w-[125vw] rotate-[-3.2deg] bg-white py-[0.7rem]">
        <p className="whitespace-nowrap text-[clamp(1rem,1.5vw,1.35rem)] font-semibold italic tracking-[-0.04em] text-gray-300">
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
          _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp; _profuel&nbsp;&nbsp;
        </p>
      </div>

      {/* Bottom White Fill */}
      <div className="absolute bottom-0 left-0 z-10 h-[10vh] w-full bg-black" />
    </section>
  );
};

export default MovementSection;