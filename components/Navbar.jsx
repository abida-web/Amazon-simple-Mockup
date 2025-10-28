"use client";
import React, { useState } from "react";
import NavButton from "./NavButton";
import { HiMenu, HiX } from "react-icons/hi";
import { SiAmazon } from "react-icons/si";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      Navbar
      <div className="hidden lg:flex md:flex sm:flex sm:text-md gap-5 pt-3 items-center justify-start">
        <NavButton href="/">All</NavButton>
        <NavButton href="/deals">Today's Deals</NavButton>
        <NavButton href="/giftcards">Gift Cards</NavButton>
      </div>
      <div className="lg:hidden md:hidden sm:hidden">
        <div className="flex justify-between items-center">
          <button className="cursor-pointer" onClick={() => setIsVisible(true)}>
            <HiMenu size={25} />
          </button>

          {isVisible && (
            <div className="fixed top-0 right-0 bg-black bottom-0 overflow-hidden transition-all duration-300 z-50 w-full">
              <div className="flex justify-end p-4">
                <button
                  className="cursor-pointer"
                  onClick={() => setIsVisible(false)}
                >
                  <HiX size={30} />
                </button>
              </div>
              <div className="flex flex-col gap-5 mt-10 px-4">
                <NavButton onClick={() => setIsVisible(false)} href="/">
                  All
                </NavButton>
                <NavButton onClick={() => setIsVisible(false)} href="/deals">
                  Today's Deals
                </NavButton>
                <NavButton
                  onClick={() => setIsVisible(false)}
                  href="/giftcards"
                >
                  Gift Cards
                </NavButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
