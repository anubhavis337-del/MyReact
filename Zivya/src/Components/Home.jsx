import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <main className="bg-[#F8F7FA] min-h-screen overflow-hidden">

      <section className="max-w-[1450px] mx-auto px-6 md:px-12 py-10 lg:py-14">

        {/* TOP LABEL */}
        <div className="flex justify-between items-center mb-10">
          <p className="text-xs tracking-[5px] text-[#8873A8] font-semibold">
            Z I V Y A
          </p>
          <p className="hidden md:block text-[10px] tracking-[3px] text-[#716A78]">
            STYLE • BEAUTY • LIFESTYLE
          </p>
        </div>

        {/* HERO */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="py-8 lg:py-12">

            <p className="text-xs tracking-[4px] text-[#927BAE] mb-7">
              THE ART OF EVERYDAY STYLE
            </p>

            <h1 className="font-['Playfair_Display'] text-6xl md:text-7xl xl:text-[96px] leading-[0.96] text-[#25222A]">
              Define
              <br />
              Your
              <br />
              <span className="italic text-[#9782B5]">
                Style.
              </span>
            </h1>

            <p className="font-['Poppins'] text-sm text-[#77717D] leading-8 max-w-sm mt-7">
              Discover a world of fashion, beauty and
              little details that make a big difference.
              Make every day your style statement.
            </p>

            <Link
              to="/products"
              className="inline-flex mt-9 bg-[#25222A] text-white px-9 py-4 text-xs tracking-[2px] hover:bg-[#927BAE] transition duration-300"
            >
              SHOP NOW <span className="ml-4">↗</span>
            </Link>

            <div className="mt-14 flex items-center gap-4">
              <div className="w-12 h-px bg-[#9782B5]"></div>
              <p className="text-[10px] tracking-[3px] text-[#77717D]">
                FIND WHAT DEFINES YOU
              </p>
            </div>

          </div>

          {/* RIGHT COLLAGE */}
          <div className="relative h-[540px] md:h-[660px]">

            {/* MAIN IMAGE */}
            <img
              src="/a1.jpeg"
              alt="Fashion collection"
              className="absolute top-0 right-0 w-[67%] h-[75%] object-cover shadow-lg"
            />

            {/* SECOND IMAGE */}
            <img
              src="/f1.jpeg"
              alt="Fashion inspiration"
              className="absolute bottom-0 left-0 w-[48%] h-[48%] object-cover border-[8px] border-[#F8F7FA] shadow-lg"
            />

            {/* THIRD IMAGE */}
            <img
              src="/f2.jpeg"
              alt="Accessories"
              className="absolute bottom-[4%] right-0 w-[37%] h-[29%] object-cover border-[6px] border-[#F8F7FA] shadow-lg"
            />

            {/* FLOATING IMAGE */}
            <img
              src="/f3.jpeg"
              alt="Beauty collection"
              className="absolute top-[42%] left-[34%] w-[25%] h-[22%] object-cover border-[6px] border-[#F8F7FA] shadow-xl"
            />

            {/* FLOATING TEXT */}
            <div className="absolute top-[7%] left-0 bg-[#EAE3F1] px-5 py-4 shadow-md">
              <p className="text-[9px] tracking-[3px] text-[#655776]">
                THE STYLE EDIT
              </p>
              <p className="font-['Playfair_Display'] italic text-xl text-[#302B36]">
                Be Different.
              </p>
            </div>

            <span className="absolute bottom-[2%] right-[3%] text-4xl text-[#9782B5]">
              ✳
            </span>

          </div>
        </div>

        {/* BRAND LINE */}
        <div className="mt-16 border-y border-[#E5DFEA] py-7 flex flex-wrap justify-between items-center gap-4">
          <p className="text-[10px] tracking-[2px] text-[#655B6E]">
            ✳ OWN YOUR STYLE
          </p>
          <p className="text-[10px] tracking-[2px] text-[#655B6E]">
            ✳ EVERYDAY ELEGANCE
          </p>
          <p className="text-[10px] tracking-[2px] text-[#655B6E]">
            ✳ MADE FOR YOUR MOMENTS
          </p>
        </div>

        {/* BOTTOM EDITORIAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">

          <div>
            <p className="text-xs tracking-[4px] text-[#9782B5] mb-4">
              MORE THAN JUST FASHION
            </p>

            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#29252E] leading-tight">
              Your style is
              <br />
              <span className="italic text-[#9782B5]">
                your identity.
              </span>
            </h2>
          </div>

          <div className="flex md:justify-end items-center gap-5">
            <img
              src="/f3.jpeg"
              alt="Beauty and lifestyle"
              className="w-28 h-36 object-cover"
            />

            <p className="max-w-xs text-sm leading-7 text-[#77717D]">
              From everyday essentials to statement
              pieces, find little things that make
              you feel a little more YOU.
            </p>
          </div>

        </div>

      </section>

      {/* FOOTER BANNER */}
      <section className="bg-[#25222A] px-6 py-16 md:py-20 text-center">

        <p className="text-[10px] tracking-[5px] text-[#C7B5DF] mb-5">
          THIS IS YOUR STYLE STORY
        </p>

        <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl text-white">
          Wear Your <span className="italic text-[#C7B5DF]">Confidence.</span>
        </h2>

        <Link
          to="/products"
          className="inline-block mt-8 bg-[#EAE3F1] text-[#25222A] px-9 py-4 text-xs tracking-[2px] hover:bg-white transition"
        >
          EXPLORE NOW ↗
        </Link>

      </section>

    </main>
  );
};

export default Home;