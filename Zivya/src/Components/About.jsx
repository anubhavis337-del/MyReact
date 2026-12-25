import React from "react";

const About = () => {
  return (
    <div className="bg-[#FFF9F8] text-[#493C49] overflow-hidden">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <p className="uppercase tracking-[5px] text-sm text-[#A17B99] mb-5">
            Welcome to ZIVYA
          </p>

          <h1 className="text-5xl md:text-7xl font-serif leading-tight">
            More Than Just Style.
            <span className="block text-[#A17B99] italic">
              It's Your Identity.
            </span>
          </h1>

          <p className="text-[#806B80] leading-8 mt-7 max-w-lg">
            ZIVYA is a space where style meets confidence.
            From everyday essentials to little things that
            make you feel special, we bring together pieces
            that celebrate your individuality.
          </p>

          <button className="mt-8 bg-[#76547A] text-white px-9 py-3 rounded-full hover:bg-[#68466B] transition">
            Explore Collection
          </button>
        </div>

        <div className="h-[480px] md:h-[580px] overflow-hidden rounded-t-[220px] rounded-b-2xl">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion editorial"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="bg-[#F8E7F0] py-12 px-6 text-center">
        <p className="text-xs uppercase tracking-[4px] text-[#806B80] mb-3">
          Discover your style
        </p>
        <h2 className="font-serif text-3xl md:text-4xl text-[#68466B]">
          A Little Something for Every Side of You.
        </h2>
      </section>

      {/* EDITORIAL IMAGE GALLERY */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-center">

          <div className="col-span-2 row-span-2">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85"
              alt="Fashion collection"
              className="w-full h-[420px] md:h-[600px] object-cover rounded-2xl"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85"
              alt="Beauty products"
              className="w-full h-[190px] md:h-[260px] object-cover rounded-2xl"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=85"
              alt="Fashion handbag"
              className="w-full h-[190px] md:h-[260px] object-cover rounded-2xl"
            />
          </div>

          <div className="col-span-2">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"
              alt="Fashion lifestyle"
              className="w-full h-[210px] md:h-[310px] object-cover rounded-2xl"
            />
          </div>

        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-[#F8EDF2] py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="uppercase tracking-[4px] text-sm text-[#A17B99] mb-4">
              Our Story
            </p>

            <h2 className="text-4xl md:text-5xl font-serif text-[#68466B] leading-tight">
              Made for Your
              <span className="italic block">Everyday Magic.</span>
            </h2>

            <p className="text-[#806B80] leading-8 mt-7">
              At ZIVYA, we believe that style is more than
              what you wear. It's how you express yourself.
              Our collection is thoughtfully brought together
              to make your everyday moments a little more
              beautiful.
            </p>

            <p className="text-[#806B80] leading-8 mt-4">
              Whether it's a new favourite accessory or
              something that completes your look, we want
              every ZIVYA find to feel special.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1000&q=85"
              alt="Fashion boutique"
              className="w-full h-[430px] object-cover rounded-2xl"
            />

            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white px-8 py-6 shadow-lg rounded-xl">
              <p className="font-serif text-3xl text-[#76547A]">
                ZIVYA
              </p>
              <p className="text-xs tracking-[3px] text-[#806B80] mt-1">
                STYLE YOUR WAY
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* OUR VALUES */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <p className="uppercase tracking-[4px] text-sm text-[#A17B99] mb-3">
            What We Believe
          </p>
          <h2 className="text-4xl font-serif text-[#68466B]">
            The ZIVYA Feeling
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            {
              title: "Everyday Elegance",
              desc: "Little details that make ordinary days feel special.",
              icon: "✧",
            },
            {
              title: "Your Individuality",
              desc: "Your style, your choices, your own beautiful identity.",
              icon: "♡",
            },
            {
              title: "Made to Inspire",
              desc: "Discover pieces that bring out your confidence.",
              icon: "✿",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#F8EDF2] rounded-2xl p-9 text-center hover:-translate-y-2 transition duration-300"
            >
              <span className="text-4xl text-[#A17B99]">
                {item.icon}
              </span>

              <h3 className="font-serif text-2xl text-[#68466B] mt-5">
                {item.title}
              </h3>

              <p className="text-[#806B80] leading-7 mt-3">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#76547A] text-white text-center px-6 py-20">
        <p className="uppercase tracking-[4px] text-sm text-[#F2DCEB] mb-4">
          Find Your Favourite
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          Your Style Story Starts Here.
        </h2>

        <p className="text-white/80 mt-5">
          Explore the world of ZIVYA and make it yours.
        </p>

        <button className="mt-8 bg-[#FFF9F8] text-[#68466B] px-9 py-3 rounded-full hover:bg-[#F8E7F0] transition">
          Shop Now
        </button>
      </section>

    </div>
  );
};

export default About;