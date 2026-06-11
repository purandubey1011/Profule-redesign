import React from "react";

const effectImg = "/home/howitworks/effect.jpg";
const machineImg = "/home/howitworks/step1.png";
const mixerImg = "/home/howitworks/step2.png";
const cupImg = "/home/howitworks/step3.png";

const Howitworks = () => {
  return (
    <section className="relative overflow-hidden bg-black px-[80px] pt-[10px] pb-[80px] text-white">
      {/* Green Lightning BG */}
      <img
        src={effectImg}
        alt=""
        className="absolute left-[-240px] top-[220px] rotate-[4deg] z-0 h-[360px] w-full object-cover opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] text-center">
        {/* Badge */}
        <div className="mx-auto inline-flex rounded-[8px] border border-white/70 px-4 py-1">
          <span className="text-[34px] font-medium leading-none">
            How It Works
          </span>
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-[35px] font-medium uppercase leading-[1.25] tracking-[-0.5px]">
          From craving to{" "}
          <span className="text-[#9cff2e]">protein</span>
          <br />
          <span className="text-[#9cff2e]">shake in seconds.</span>
        </h2>

        {/* Steps */}
<div className="mt-10 flex flex-wrap justify-center gap-8 xl:gap-12">
  {/* Card */}
  <div className="flex-1 min-w-[18rem] max-w-[24rem]">
    <h3 className="mb-4 text-center text-xl font-bold text-[#9cff2e]">
      Step 01
    </h3>

    <div className="relative flex min-h-[13rem] items-center overflow-hidden rounded-3xl border border-white/60 bg-black p-6">
      <div className="z-10 flex w-2/3 flex-col justify-center">
        <h4 className="text-xl font-black leading-tight text-[#9cff2e]">
          Choose
          <br />
          Your Protein
        </h4>

        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Select From Available Flavours And Preferences.
        </p>
      </div>

      <img
        src={machineImg}
        alt=""
        className="absolute right-[5%] top-1/2 w-[38%] -translate-y-1/2 object-contain"
      />
    </div>
  </div>

  {/* Step 02 */}
  <div className="flex-1 min-w-[18rem] max-w-[24rem]">
    <h3 className="mb-4 text-center text-xl font-bold text-[#9cff2e]">
      Step 02
    </h3>

    <div className="relative flex min-h-[13rem] items-center overflow-hidden rounded-3xl border border-white/60 bg-black p-6">
      <div className="z-10 flex w-2/3 flex-col justify-center">
        <h4 className="text-xl font-black leading-tight text-[#9cff2e]">
          Let ProFuel
          <br />
          Mix It
        </h4>

        <p className="mt-3 text-sm leading-relaxed text-white/80">
          The Machine Dispenses, Mixes, And Prepares Your Shake Automatically.
        </p>
      </div>

      <img
        src={mixerImg}
        alt=""
        className="absolute right-[-7%] top-1/2 w-[55%] -translate-y-1/2 object-contain"
      />
    </div>
  </div>

  {/* Step 03 */}
  <div className="flex-1 min-w-[18rem] max-w-[24rem]">
    <h3 className="mb-4 text-center text-xl font-bold text-[#9cff2e]">
      Step 03
    </h3>

    <div className="relative flex min-h-[13rem] items-center overflow-hidden rounded-3xl border border-white/60 bg-black p-6">
      <div className="z-10 flex w-2/3 flex-col justify-center">
        <h4 className="text-xl font-black leading-tight text-[#9cff2e]">
          Grab & Go
        </h4>

        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Your Protein Shake Is Ready Instantly In A Premium ProFuel Cup.
        </p>
      </div>

      <img
        src={cupImg}
        alt=""
        className="absolute right-[2%] top-1/2 w-[38%] -translate-y-1/2 rotate-[-8deg] object-contain"
      />
    </div>
  </div>
</div>

        {/* Bottom Text */}
        <p className="mt-12 text-[15px] font-black tracking-[-0.3px] text-white/90">
          Smart. Fast. Consistent. Every Single Time
        </p>
      </div>
    </section>
  );
};

export default Howitworks;