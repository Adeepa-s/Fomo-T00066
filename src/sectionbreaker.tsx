import React from "react";
import Logo from "./assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-yellow-500 py-8 overflow-hidden">
      {/* Scrolling animation container */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-8 lg:gap-25 animate-scroll">
        {/* Repeat the pattern multiple times to fill the screen */}
        {[...Array(20)].map((_, i) => (
          <div key={i} className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5 flex-shrink-0">
            <img
              src={Logo}
              alt="Logo"
              className="w-8 h-8 sm:w-10 sm:h-10 md:w-20 md:h-20"
            />
            <span
              className="font-grandstander font-bold text-black text-xl sm:text-2xl md:text-3xl lg:text-4xl whitespace-nowrap"
              style={{ fontFamily: "Grandstander, cursive" }}
            >
              $Fomo$
            </span>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;