import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="bg-[#F8E7E9] text-[#49343B] flex items-center justify-between px-8 py-3 shadow-md">

      <div className="flex items-center gap-3">
      <img src="/ZivyaLogo.png" alt="Logo" className="h-12 w-auto object-contain" />
      <h1 className="text-3xl font-bold text-[#38252D]">ZIVYA</h1>
      </div>
       <form>
        <input
          type="text"
          placeholder="Search products..."
          className="px-6 py-2 w-200 rounded-full border border-[#38252D] focus:outline-none focus:ring-2 focus:ring-[#38252D]"
        />
      </form>
      <div className="flex items-center gap-6 font-bold text-[#38252D]">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/products">Products</Link>  
        <Link to="/cart">🛒</Link>
      </div>
    </div>
  );
};

export default Navbar;
