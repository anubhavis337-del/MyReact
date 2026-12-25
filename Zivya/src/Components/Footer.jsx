import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#242127] text-white pt-16 pb-6 px-6 md:px-12">

      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* BRAND */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-4xl font-['Playfair_Display'] tracking-[4px]">
                ZIVYA<span className="text-[#BDA9D8]">.</span>
              </h2>
            </Link>

            <p className="text-[#C4BEC9] mt-5 text-sm leading-7 max-w-xs">
              Where Style Meets You. Discover fashion, beauty and
              everyday essentials that make you uniquely you.
            </p>

            <div className="flex gap-5 mt-7">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-xs tracking-widest text-[#D4C8E5] hover:text-white transition"
              >
                INSTAGRAM ↗
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="text-xs tracking-widest text-[#D4C8E5] hover:text-white transition"
              >
                FACEBOOK ↗
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-['Playfair_Display'] text-xl mb-6">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-[#C4BEC9]">
              <li>
                <Link to="/" className="hover:text-[#C7B5DF] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#C7B5DF] transition">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C7B5DF] transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C7B5DF] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="font-['Playfair_Display'] text-xl mb-6">
              Discover
            </h3>

            <ul className="space-y-4 text-sm text-[#C4BEC9]">
              <li>
                <Link to="/products" className="hover:text-[#C7B5DF] transition">
                  Fashion
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#C7B5DF] transition">
                  Beauty & Makeup
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#C7B5DF] transition">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#C7B5DF] transition">
                  Electronics
                </Link>
              </li>
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div>
            <h3 className="font-['Playfair_Display'] text-xl mb-6">
              Customer Care
            </h3>

            <ul className="space-y-4 text-sm text-[#C4BEC9]">
              <li>
                <Link to="/help" className="hover:text-[#C7B5DF] transition">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[#C7B5DF] transition">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#C7B5DF] transition">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#C7B5DF] transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* NEWSLETTER */}
        <div className="border-y border-white/15 py-10 text-center">

          <p className="text-[10px] tracking-[4px] text-[#BDA9D8] mb-4">
            STAY IN THE LOOP
          </p>

          <h3 className="text-3xl md:text-4xl font-['Playfair_Display']">
            A Little Style in Your Inbox.
          </h3>

          <p className="text-[#C4BEC9] text-sm mt-4">
            Get updates on new arrivals, trends and exclusive offers.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mt-7"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-3.5 bg-white text-[#242127] text-sm outline-none placeholder:text-gray-400"
            />

            <button
              type="submit"
              className="bg-[#C7B5DF] text-[#242127] px-8 py-3.5 text-xs tracking-widest font-semibold hover:bg-white transition"
            >
              SUBSCRIBE ↗
            </button>
          </form>

        </div>

        {/* BOTTOM */}
        <div className="pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-[#AAA3B1] tracking-wide">
            © 2026 ZIVYA. All Rights Reserved.
          </p>

          <p className="font-['Playfair_Display'] italic text-[#C7B5DF] text-lg">
            Where Style Meets You.
          </p>

          <p className="text-[10px] tracking-[3px] text-[#AAA3B1]">
            MADE WITH STYLE.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;