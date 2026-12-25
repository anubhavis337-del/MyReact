import { Link } from "react-router";

const Navbar = ({ cart = [] }) => {
  return (
    <div className="bg-[#F8E7F0] text-[#49334D] shadow-sm border-b border-[#EAD5E5]">

      <div className="flex items-center justify-between px-8 py-3">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/ZivyaLogo.png"
            alt="Zivya Logo"
            className="h-12 w-auto object-contain"
          />

          <h1 className="text-3xl font-bold tracking-[3px] text-[#68466B]">
            ZIVYA
          </h1>
        </Link>

        {/* Search */}
        <form className="w-[32%]">
          <div className="flex items-center bg-white rounded-full px-5 py-2 border border-[#E5CCDF] focus-within:border-[#A77BA8] transition">
            <span className="text-[#A77BA8]">⌕</span>
            <input
              type="text"
              placeholder="Search your favourites..."
              className="w-full bg-transparent px-3 text-sm text-[#49334D] placeholder:text-[#B49BB3] focus:outline-none"
            />
          </div>
        </form>

        {/* Navigation */}
        <div className="flex items-center gap-7 text-sm font-semibold text-[#68466B]">

          <Link to="/" className="hover:text-[#B16E9F] transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-[#B16E9F] transition">
            About
          </Link>

          <Link to="/contact" className="hover:text-[#B16E9F] transition">
            Contact
          </Link>

          <Link to="/products" className="hover:text-[#B16E9F] transition">
            Shop
          </Link>

          <Link
            to="/cart"
            className="bg-[#76547A] text-white px-5 py-2 rounded-full hover:bg-[#604365] transition shadow-sm"
          >
            Cart ({cart.length})
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Navbar;