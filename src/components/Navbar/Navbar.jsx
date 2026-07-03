import React, { useEffect, useState } from "react";
// import { GoHeartFill } from "react-icons/go";
import { FaShoppingCart } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import {Link} from 'react-router-dom'
import { useAppContext } from "../../context/AppContext";

const Navbar = () => {
   const { search, setSearch, cart } = useAppContext();
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${isScrolled
        ? "shadow-[0_4px_25px_rgba(0,0,0,0.08)]"
        : ""
        }`}
    >
      <nav className="flex justify-between items-center max-w-[1400px] mx-auto px-4 md:px-8 h-[12vh] md:h-[14vh]">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold">
          Gr<span className="text-orange-500 uppercase">o</span>cify
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-x-12">
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-orange-500"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-500 hover:text-orange-500 transition-colors"
            >
              About Us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-500 hover:text-orange-500 transition-colors"
            >
              Process
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-500 hover:text-orange-500 transition-colors"
            >
              Contact Us
            </a>
          </li>
        </ul>

        {/* Nav Actions */}
        <div className="flex items-center gap-x-5">
          {/* Search */}
          <div className="hidden md:flex items-center p-1 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}

              autoComplete="off"
              className="px-3 h-[5vh] focus:outline-none"
            />

            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white h-10 w-10 rounded-full flex justify-center items-center text-xl">
              <IoSearch />
            </button>
          </div>

          {/* Icons */}
         <div className="flex items-center gap-2 relative">
           {/* <a href="#" className="text-2xl text-zinc-800">
            <GoHeartFill />
          </a> */}

          <Link to="/cart" className="text-2xl text-zinc-800">
  <FaShoppingCart />
</Link>
          <span className="absolute -top-4 -right-3 bg-orange-600 w-6 h-6 rounded-full text-white flex items-center justify-center text-sm">
  {cart.length}
</span>
         </div>

          {/* Hamburger Menu */}
          <button
            type="button"
            className="md:hidden text-3xl text-zinc-800"
            onClick={toggleMenu}
          >
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`md:hidden absolute top-[95px] left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white backdrop-blur-xl shadow-xl rounded-xl p-6 flex flex-col items-center gap-y-8 transition-all duration-500 ${showMenu
            ? "opacity-100 visible"
            : "opacity-0 invisible"
            }`}
        >
          <li>
            <a href="#" className="font-semibold text-orange-500">
              Home
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-500 hover:text-orange-500"
            >
              About Us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-500 hover:text-orange-500"
            >
              Process
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold text-zinc-500 hover:text-orange-500"
            >
              Contact Us
            </a>
          </li>

          {/* Mobile Search */}
          <div className="flex items-center p-1 border-2 border-orange-500 rounded-full w-full">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}

              autoComplete="off"
              className="flex-1 px-3 h-[5vh] focus:outline-none"
            />

            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white h-10 w-10 rounded-full flex justify-center items-center text-xl">
              <IoSearch />
            </button>
          </div>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;