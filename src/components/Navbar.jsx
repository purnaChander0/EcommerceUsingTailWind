import React from "react";

function Navbar() {
  return (
    <div className="bg-black text-white flex justify-between py-4 px-16">
      <div className="flex items-center justify-center gap-5">
        <span className="text-lg font-medium cursor-pointer"> ShopEase</span>
        <span className="text-sm cursor-pointer hover:underline">Shop</span>
        <span className="text-sm cursor-pointer hover:underline">
          Best Sellers
        </span>{" "}
        <span className="text-sm cursor-pointer hover:underline">Deals</span>
      </div>
      <div className="md:flex items-center justify-center gap-5 hidden">
        <div className="flex hover:underline cursor-pointer hover:text-blue-400 items-center justify-center gap-1">
          <img
            src="assets/cart-icon.svg"
            alt=""
            className="brightness-0 invert h-6 w-6"
          />
          <span className="text-sm">Cart</span>
        </div>
        <div className=" hover:underline cursor-pointer hover:text-blue-400 text-sm ">
          <span>Help</span>
        </div>
        <div className=" hover:underline cursor-pointer hover:text-blue-400 text-sm ">
          <span>Login</span>
        </div>
        <div className="cursor-pointer text-black bg-white p-2 rounded-lg text-md font-medium ">
          <span>Sign up</span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
