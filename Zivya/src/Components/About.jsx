import React from 'react'
const About = () => {
  return (
    <section className="relative w-full min-h-[calc(100vh-64px)] bg-[#FFF5F7] px-6 md:px-12 lg:px-16 py-10 overflow-hidden mt-0">

      <div className="flex flex-col items-center justify-center text-center">
      <img className="w-full h-[60vh] object-cover"src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=90"></img>
      <h1 className="text-[#542D40] text-6xl font-bold">More Than Just Style.</h1>
      <h1 className='text-[#D99AAF] text-4xl font-bold'>It's your Identity</h1>
      <p className="text-[#80566A] ">Discover beauty, fashion and confidence with ZIVYA</p>
      <button className="bg-[#80566A] text-white hover:bg-[#843B59] h-8 w-60 rounded-4xl">EXPLORE YOUR WORLD</button>
      </div>
      <div className="w-full">
      <img className=" w-full h-[80vh] object-cover"src="https://plus.unsplash.com/premium_photo-1731170990911-e53fb3c49b34?auto=format&fit=crop&w=2000&q=90"></img>
    <h1>heloooo</h1>
    </div>

    </section>
  );
};
export default About;
