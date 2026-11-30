import React from "react";
const About = () => {
  return (
    <div className="max-w-full bg-[#FFF1F3]">
      <section className=" py-22">
        <div
          className="max-w-7xl mx-auto grid
  grid-cols-1 md:grid-cols-2 items-center gap-5 "
        >
          {/* Text */}
          <div className="mx-auto">
            <img
              className="w-[90px] h-[90px] object-contain mb-2 ml-40"
              src="/ZivyaLogo.png"
            ></img>
            <h1 className="text-[#542D40] text-6xl font-bold ">
              More Than Just Style.
            </h1>
            <h1 className="text-[#D99AAF] text-4xl font-bold mt-5">
              It's your Identity
            </h1>
            <p className="text-[#80566A] mt-5">
              Discover beauty, fashion and confidence with ZIVYA
            </p>
            <button className="bg-[#80566A] text-white hover:bg-[#843B59] h-8 w-60 rounded-4xl mt-5">
              EXPLORE YOUR WORLD
            </button>
          </div>

          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1739208975009-f83cc2662293?q=80&w=734&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            className="w-full h-[520px] object-cover rounded-xl"
          ></img>
        </div>
      </section>

      <section className="  px-12 grid grid-cols-1 md:grid-cols-3 gap-5">
        <img
          className="w-full h-[600px] object-cover rounded-xl"
          src="https://plus.unsplash.com/premium_photo-1701204056531-f82d31308f1f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        ></img>

        <img
          className="w-full h-[600px] object-cover rounded-xl"
          src="https://images.unsplash.com/photo-1730674883706-3b186e49f219?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        ></img>

        <img
          className="w-full h-[600px] object-cover rounded-xl"
          src="https://images.unsplash.com/photo-1764333746348-1df13b3a4aae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        ></img>
      </section>

      <div className="text-center max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-[#56304F] mb-4 ">
          Our Brand Story
        </h1>

        <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-[#80566A] mb-5">
          Where Style Meets Confidence
        </h2>

        <p className="text-lg text-[#80566A] font-['Poppins'] leading-8 mb-5">
          ZIVYA was created with a simple belief: style is more than what you
          wear; it's how you express yourself.                                    
        </p>

        <p className="text-base text-[#80566A] font-['Poppins'] leading-8 mb-5">
          We bring together fashion, beauty and everyday essentials to help you
          discover your own style. From trendy fashion pieces to beauty
          must-haves and stylish accessories, every choice is an opportunity to
          express your individuality.
        </p>

        <p className="text-base text-[#80566A] font-['Poppins'] leading-8 mb-8">
          We believe every woman deserves to feel confident, beautiful and
          unique in her own way.
        </p>

        <h3 className="text-xl md:text-2xl font-['Playfair_Display'] italic font-semibold text-[#B76E8A]">
          Your Style. Your Rules. Your ZIVYA.
        </h3>
      </div>
    </div>
  );
};
export default About;
