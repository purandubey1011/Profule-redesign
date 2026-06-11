import React from "react";

const collageImg = "/home/protienfeel/img.jpg";

const Proteinfeel = () => {
  return (
    <section className="relative z-[999] -mt-[10px] overflow-visible bg-black px-[70px] pt-[10px] pb-[95px]">
      <div className="relative mx-auto flex max-w-full items-center justify-between gap-12">
        {/* Left Image */}
        <div className="relative z-[1000] h-[360px] w-[52%]">
          <img
            src={collageImg}
            alt="Protein Experience"
            className="
              absolute
              left-[-20px]
              top-[-100px]
              z-[1000]
              w-[760px]
              rotate-[-6deg]
              rounded-[48px]
              object-contain
            "
          />
        </div>

        {/* Right Content */}
        <div className="relative z-[1000] ml-auto w-[48%] py-[40px]">
          <h2 className="text-[58px] font-black uppercase leading-[1.12] tracking-[-1px] text-white">
            <span className="text-[#a6ff2e]">Protein</span>
            <br />
            shouldn’t feel
            <br />
            complicated.
          </h2>

          <p className="mt-14 text-[13px] font-medium uppercase tracking-[-0.3px] text-[#a6ff2e]">
            No Waiting&nbsp;&nbsp; | &nbsp;&nbsp;No Manual Mixing&nbsp;&nbsp; |{" "}
            &nbsp;&nbsp;No Missed Protein&nbsp;&nbsp; | &nbsp;&nbsp;Just Tap,
            Dispense, And Fuel
          </p>
        </div>
      </div>
    </section>
  );
};

export default Proteinfeel;