"use client";
import React, { useRef } from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function NavBar({ isDarkMode, setIsDarkMode }) {
  const [isScroll, setIsScroll] = useState(false);
  const sideMenu = useRef();

  function openMenu() {
    sideMenu.current.style.transform = "translateX(-16rem)";
  }

  function closeMenu() {
    sideMenu.current.style.transform = "translateX(16rem)";
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`wrap h-[72px] flex justify-between items-center w-full fixed top-0 z-50 bg-canvas border-b transition-colors ${
          isScroll ? "border-line" : "border-transparent"
        }`}
      >
        <a href="#top">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            className="w-28 cursor-pointer mr-14 mix-blend-multiply dark:mix-blend-normal"
            alt="Mohanad Hisham, back to top"
          />
        </a>

        <ul className="hidden md:flex gap-6 lg:gap-8 items-center">
          <li>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#top">
              Home
            </a>
          </li>
          <li>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#work">
              Work
            </a>
          </li>
          <li>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#about">
              About
            </a>
          </li>
          <li>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#services">
              Services
            </a>
          </li>
          <li>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#contact">
              Contact
            </a>
          </li>
        </ul>

        <div className="flex gap-4">
          <button onClick={() => setIsDarkMode((prev) => !prev)}>
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              className="w-6"
              alt={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            />
          </button>
          <a
            href="#contact"
            className="btn btn-line !hidden !h-11 ml-4 lg:!inline-flex"
          >
            Contact me
          </a>

          <button onClick={openMenu} className="block md:hidden ml-3">
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              className="w-6"
              alt="Open menu"
            />
          </button>
        </div>
        {/* mobile menu */}

        <ul
          ref={sideMenu}
          className="flex md:hidden flex-col gap-4 fixed top-0 bottom-0 -right-64 py-20 px-10 w-64 h-screen bg-band transition duration-500"
        >
          <div onClick={closeMenu} className="absolute right-6 top-6">
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt=""
              className="w-6 cursor-pointer"
            />
          </div>
          <li onClick={closeMenu}>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#top">
              Home
            </a>
          </li>
          <li onClick={closeMenu}>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#work">
              Work
            </a>
          </li>
          <li onClick={closeMenu}>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#about">
              About
            </a>
          </li>
          <li onClick={closeMenu}>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#services">
              Services
            </a>
          </li>
          <li onClick={closeMenu}>
            <a className="py-2 font-medium underline-offset-4 hover:underline" href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
