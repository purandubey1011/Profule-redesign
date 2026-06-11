import React from "react";

const machineImg = "/home/opportunity/img.png";

const FranchiseSection = () => {
  return (
    <section className="relative overflow-hidden bg-white px-[7vw] py-[3.5rem]">
      <div className="relative mx-auto flex min-h-[31rem] max-w-[77rem] items-center justify-between">
        {/* Left Content */}
        <div className="relative z-20 w-[58%]">
          <div className="inline-flex rounded-lg bg-[#d7d7d7] px-4 py-2">
            <p className="text-[1.45rem] font-medium uppercase tracking-[-0.03em] text-black">
              Franchise & Placement Opportunities
            </p>
          </div>

          <h2 className="mt-12 max-w-[66rem] text-[2.35rem] font-black uppercase leading-[1.35] tracking-[-0.03em] text-black">
            Want ProFuel At Your Gym, Office,
            <br />
            Campus, Or Commercial Space?
          </h2>

          <p className="mt-10 max-w-[36rem] text-[1.08rem] font-medium capitalize leading-[1.45] text-black">
            ProFuel Is Open For Partnerships, Rentals, And Franchise
            Opportunities For High-Potential Locations.
            <br />
            If Your Space Has The Right Audience, ProFuel Can Help You Offer A
            Premium Wellness Experience With Strong Business Potential.
          </p>

          <button className="mt-12 rounded-lg bg-[#83d11b] px-7 py-3 text-[1.35rem] font-black text-black">
            Explore Franchise Options
          </button>
        </div>

        {/* Right Machine */}
        <div className="absolute bottom-[-8vh] right-[-5rem] z-10 w-[60%]">
          <img
            src={machineImg}
            alt="ProFuel Machine"
            className="w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default FranchiseSection;