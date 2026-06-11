import React from "react";

const robotImg = "/home/hero/robot.png"; // replace this path later

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f3f3f3]">
      <div className="relative h-[130vh] overflow-hidden bg-black">
        
        {/* Background Glow */}
        <div className="absolute left-1/2 top-[70%] h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5B8E08]/90 blur-[120px]" />

        {/* Back ProFuel Text */}
<img
  src="/home/hero/text.png" // your uploaded logo path
  alt="Profuel"
  className="
    pointer-events-none
    absolute
    left-1/2
    top-[-40%]
    -translate-x-1/2
    w-full
    opacity-[0.08]
    select-none
    z-0
  "
/>



        {/* Left Content */}
        <div className="absolute left-[80px] top-[52%] z-20 -translate-y-1/2">
          <h2 className="text-[55px] font-black uppercase leading-[1] tracking-[-2px] text-white">
            Protein.
            <br />
            <span className="text-[#8cff12]">Instantly.</span>
            <br />
            Anywhere.
          </h2>

          <p className="mt-9 max-w-[330px] text-[20px] leading-[1.35] text-white/90">
            Fresh protein shakes. Zero waiting.
            <br />
            Powered by automation.
          </p>

          <div className="mt-6 flex gap-5">
            <button className="rounded-[12px] bg-[#8cff12] px-7 py-3 text-[18px] font-bold text-black">
              Explore Profuel
            </button>
            <button className="rounded-[12px] border border-white bg-black px-7 py-3 text-[18px] font-bold text-white">
              Partner With Us
            </button>
          </div>
        </div>

        {/* Right Glass Card */}
        <div className="absolute right-[78px] top-[60%] z-20 w-[350px] -translate-y-1/2 rounded-[24px] border border-white/20 bg-white/25 p-6 text-white backdrop-blur-md">
          <h3 className="text-[26px] font-black uppercase leading-[0.95]">
            A Smart Protein
            <br />
            <span className="text-[#8cff12]">Vending Experience</span>
          </h3>
          <p className="mt-4 text-[18px] leading-[1.35] text-white/90">
            designed for gyms, campuses, offices, studios, and modern
            high-performance spaces.
          </p>
        </div>

        {/* Robot */}
        <img
          src={robotImg}
          alt="Profuel Robot"
          className="absolute bottom-[-310px] left-1/2 z-20 w-[650px] -translate-x-1/2 object-contain"
        />

        {/* Green Circle Behind Robot */}
        <div className="absolute bottom-[-260px] left-1/2 z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-t-full border border-white/30 bg-[#80a83f]/80" />

        {/* Bottom Shape */}
        <div className="absolute bottom-0 left-0 z-30 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 350"
            preserveAspectRatio="none"
            className="h-[350px] w-full"
          >
            <path
              fill="#fff"
              d="
                M0,95
                C0,155 45,185 95,185
                H350
                C440,185 465,320 555,320
                H885
                C975,320 1000,185 1090,185
                H1345
                C1395,185 1440,155 1440,95
                V350
                H0
                Z
              "
            />
          </svg>
        </div>

        {/* Bottom Button */}
        <button className="absolute bottom-[27px] left-[80px] z-40 rounded-[12px] bg-[#a6ff3d] px-6 py-2 text-[21px] font-bold text-black">
          What is ProFuel?
        </button>
      </div>
    </section>
  );
};

export default Hero;