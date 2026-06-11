import React from "react";

const robotImg = "/home/why/robot.png";
const userCardImg = "/home/why/img1.png";
const businessCardImg = "/home/why/img2.png";

const WhyProfuel = () => {
  return (
    <section className="relative overflow-hidden bg-black pt-8 text-white">
      <div className="mx-auto max-w-[72rem] px-8">
        {/* Top */}
        <div className="text-center">
          <div className="mx-auto inline-flex rounded-xl border border-[#8cdd22]/80 px-7 py-2">
            <span className="text-2xl font-black leading-none">
              Why ProFuel?
            </span>
          </div>

          <p className="mt-6 text-base font-medium uppercase tracking-wide text-[#9cff2e]">
            Designed For Users. Built For Businesses.
          </p>
        </div>

        {/* Main Layout */}
        <div className="relative mt-14 grid min-h-[43rem] grid-cols-[52%_48%]">
          {/* Robot */}
          <div className="relative">
            <img
              src={robotImg}
              alt="ProFuel Robot"
              className="absolute bottom-[-5rem] left-[-1.2rem] z-20 w-[44rem] object-contain"
            />
          </div>

          {/* Right Content */}
          <div className="relative z-30 flex flex-col pt-12">
            {/* Cards */}
            <div className="flex items-start gap-6">
              {/* Card 1 */}
              <div className="mt-8 flex h-[17rem] w-[8rem] flex-col border border-white/50 bg-black p-2">
                <div className="mb-3 flex justify-center">
                  <span className="rounded-full border border-[#9cff2e] px-3 py-1 text-[0.45rem] font-black uppercase text-[#9cff2e]">
                    For Users
                  </span>
                </div>

                <h4 className="mb-3 text-center text-[0.52rem] font-black uppercase leading-tight text-white">
                  Instant Access To Protein Shakes Without Carrying Powder,
                  Bottles, Or Waiting In Queues.
                </h4>

                <img
                  src={userCardImg}
                  alt=""
                  className="mt-auto h-[8rem] w-full object-cover"
                />
              </div>

              {/* Card 2 */}
              <div className="flex h-[17rem] w-[8rem] flex-col border border-white/50 bg-black p-2">
                <div className="mb-3 flex justify-center">
                  <span className="rounded-full border border-[#9cff2e] px-3 py-1 text-[0.45rem] font-black uppercase text-[#9cff2e]">
                    For Businesses
                  </span>
                </div>

                <h4 className="mb-3 text-center text-[0.52rem] font-black uppercase leading-tight text-white">
                  A Modern Wellness-Tech Solution That Adds Value To Your Space
                  And Creates A New Revenue Opportunity.
                </h4>

                <img
                  src={businessCardImg}
                  alt=""
                  className="mt-auto h-[8rem] w-full object-cover"
                />
              </div>
            </div>

            {/* Energy Text */}
            <h2 className="mt-16 text-[4rem] font-black leading-[1.18] tracking-[-0.06em] text-[#61734b]">
              Energy.
              <br />
              Anytime.
              <br />
              Anywhere.
            </h2>

            <button className="mt-8 mb-10 w-fit rounded-xl bg-[#8cdd22] px-5 py-2 text-sm font-black uppercase text-black">
              Bring ProFuel To Your Space
            </button>
          </div>
        </div>
      </div>

      <div className="h-8 w-full bg-white" />
    </section>
  );
};

export default WhyProfuel;