import React from "react";
import DesktopBG from "./assets/d--background.png"; // desktop background
import MobileBG from "./assets/m-background.png";   // mobile background
import Cat from "./assets/magic-cat.png";           // cat image

const Tokenomics = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden mx-auto max-w-[1920px]">
      {/* Backgrounds */}
      <img 
        src={DesktopBG} 
        alt="Desktop Background" 
        className="hidden md:block absolute inset-0 w-full h-full object-cover"
      />
      <img 
        src={MobileBG} 
        alt="Mobile Background" 
        className="md:hidden absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Content inside background */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        {/* Text overlay - aligned to blackboard area */}
        <div className="text-center text-white mb-40 md:mb-40 md:ml-50">
          <div className="space-y-4 md:space-y-3">
            <p className="text-xl md:text-4xl lg:text-4xl tracking-wide">
              Token Supply - 10 M
            </p>
            <p className="text-xl md:text-4xl lg:text-4xl tracking-wide">
              Buy/Sell Tax - 0%
            </p>
            <p className="text-xl md:text-4xl lg:text-4xl tracking-wide">
              Liquidity Burnt
            </p>
          </div>
        </div>

        {/* TOKENOMICS Text - Mobile */}
        <p className="absolute md:hidden top-60 left-1/2 -translate-x-1/2 text-3xl font-bold text-black">
        TOKENOMICS
        </p>

        {/* TOKENOMICS Text - Desktop */}
        <p className="hidden md:block absolute bottom-28 md:bottom-45 xl:bottom-60 xl:ml-160 -translate-x-1/2 text-3xl md:text-7xl font-bold text-black">
        TOKENOMICS
        </p>
      
        {/* Cat image fixed bottom-right */}
        <img 
          src={Cat} 
          alt="Magic Cat" 
          className="absolute bottom-15 right-4 md:bottom-12 md:right-53 w-65 h-80 md:w-32 md:h-32 lg:w-75 lg:h-100"
        />
      </div>
    </div>
  );
};

export default Tokenomics;
