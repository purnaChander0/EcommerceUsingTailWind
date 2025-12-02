import React from "react";

const HeroSection = () => {
  return (
    <div className="flex items-center justify-center gap-8 lg:gap-0  lg:justify-between w-[82%] m-auto mt-20 lg:flex-nowrap flex-wrap">
      <div className="flex flex-col gap-2 w-full ">
        <span className="text-[3.25rem] font-medium">
          Shop Smarter. Shop Better.
        </span>
        <span className="w-full lg:w-[38rem]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus
          quas nostrum non fuga dolore? Lorem ipsum dolor sit amet.lorem4 Lorem
          ipsum dolor sit.
        </span>
        <div className="flex gap-4 mt-4">
          <button className="rounded-md cursor-pointer bg-black px-4 py-2  font-medium text-gray-300 hover:bg-black/75">
            Show Now
          </button>
          <button className="rounded-md  cursor-pointer bg-black px-4 py-2  hover:bg-black/75  text-gray-300 font-medium">
            Explore Deals
          </button>
        </div>
      </div>

      <img
        src="assets/shop.svg"
        alt="shop"
        className="w-[20rem] lg:w-[30rem] lg:h-[25rem]"
      />
    </div>
  );
};

export default HeroSection;
