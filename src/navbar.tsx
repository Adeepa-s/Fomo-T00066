import React, { useState } from "react";
import Logo from "./assets/logo.png"; // logo image (your cat logo)
import Menu from "./assets/menu.png"; // hamburger menu (3 yellow lines)

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full absolute top-0 left-0 z-50 bg-transparent">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <img
          src={Logo}
          alt="Logo"
          className="h-14 w-auto object-contain cursor-pointer"
        />

        {/* Menu Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
        >
          <img
            src={Menu}
            alt="Menu"
            className="h-8 w-auto object-contain cursor-pointer"
          />
        </button>
      </div>

      {/* Dropdown (Optional – only if you want to show something when clicked) */}
      {isOpen && (
        <div className="absolute top-16 right-6 bg-white shadow-lg rounded-lg p-4">
          <p className="text-gray-700">Menu Content Here</p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
