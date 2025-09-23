import React from "react";
import Logo from "./assets/logo.png";
import CatWithTable from "./assets/cat-scientist.png";
import BG from "./assets/bg-window.png";
import BuyNow from "./assets/buy-now.png";
import Telegram from "./assets/telegram.png";
import XIcon from "./assets/x.png";
import Chart from "./assets/chart.png";
import Info from "./assets/info.png";
import Menu from "./assets/menu.png";
import Title from "./assets/FOMO-LAB.png";
import Atom from "./assets/atom.png"; // atom image (left bottom)
import CatSmall from "./assets/cat-small.png"; // small cat image (bottom right)
import FomoTitle from "./assets/FOMO.png"; // "FOMO" title image (bottom center)
import PinkBar from "./assets/pink-bar.png"; // pink bar background

const Home: React.FC = () => {
  const contractAddress = "0xb612bfc5ce2fb1337bd29f5af24ca85dbb181ce2";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress);
  };

  return (
    <div className="min-h-screen bg-[#3C3F54]">
      {/* -------------------- TOP SECTION (Lab) -------------------- */}
      <div className="relative w-full">
        {/* Background */}
        <img
          src={BG}
          alt="bg"
          className="w-full h-auto object-cover pointer-events-none"
        />

        {/* Top bar: logo and menu */}
        <div className="absolute top-4 left-4 md:top-8 md:left-8">
          <img src={Logo} alt="logo" className="w-[60px] h-[50px] md:w-[86px] md:h-[71px] rounded-full" />
        </div>
        <div className="absolute top-4 right-4 md:top-8 md:right-8">
          <img src={Menu} alt="menu" className="w-[50px] h-[35px] md:w-[67px] md:h-[46px]" />
        </div>

        {/* Welcome text */}
        <div className="absolute top-4 md:top-8 left-0 right-0 text-center">
          <p className="uppercase tracking-widest text-gray-800 text-2xl md:text-4xl lg:text-5xl font-bold">
            Welcome to
          </p>
        </div>

        {/* Title image */}
        <div className="absolute top-16 md:top-24 left-0 right-0 flex justify-center">
          <img
            src={Title}
            alt="FOMO LAB Title"
            className="w-[200px] md:w-[400px] lg:w-[500px] xl:w-[600px] mx-auto"
          />
        </div>

        {/* Social icons left */}
        <div className="absolute left-4 md:left-12 lg:left-20 top-32 md:top-48 lg:top-56 flex flex-col md:flex-row gap-2 md:gap-4">
          <img
            src={Telegram}
            alt="tg"
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[109px] lg:h-[109px]"
          />
          <img
            src={XIcon}
            alt="x"
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[109px] lg:h-[109px]"
          />
        </div>

        {/* Social icons right */}
        <div className="absolute right-4 md:right-12 lg:right-20 top-32 md:top-48 lg:top-56 flex flex-col md:flex-row gap-2 md:gap-4">
          <img
            src={Chart}
            alt="chart"
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[109px] lg:h-[109px]"
          />
          <img
            src={Info}
            alt="info"
            className="w-[60px] h-[60px] md:w-[80px] md:h-[80px] lg:w-[109px] lg:h-[109px]"
          />
        </div>

        {/* Cat + Table */}
        <div className="absolute left-0 right-0 top-24 md:top-36 lg:top-40 flex justify-center">
          <div className="relative">
            <img 
              src={CatWithTable} 
              alt="cat with table" 
              className="w-[300px] md:w-[600px] lg:w-[800px] xl:w-[1000px] h-auto" 
            />
            
            {/* Buy Now button overlay */}
            <div className="absolute bottom-4 md:bottom-8 lg:bottom-12 left-1/2 transform -translate-x-1/2">
              <img 
                src={BuyNow} 
                alt="buy" 
                className="w-[120px] md:w-[200px] lg:w-[280px] cursor-pointer hover:scale-105 transition-transform" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute md:bottom-8 lg:bottom-1 left-1/2 transform -translate-x-1/2 z-10">
              <img 
                src={PinkBar} 
                alt="pink bar" 
                className="md:w-[200px] lg:w-[1731px]" 
              />
      </div>

      {/* -------------------- BOTTOM FOMO SECTION -------------------- */}
      <div className="w-full py-8 md:py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6 md:gap-12">
          {/* Left - Atom image */}
          <div className="flex-shrink-0">
            <img 
              src={Atom} 
              alt="atom" 
              className="w-[80px] md:w-[120px] lg:w-[160px] xl:w-[200px] h-auto" 
            />
          </div>

          {/* Center - FOMO title and description */}
          <div className="flex-1 text-center">
            <img
              src={FomoTitle}
              alt="FOMO title"
              className="w-[150px] md:w-[200px] lg:w-[250px] mx-auto mb-4 md:mb-6"
            />
            <p className="text-white text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
              Hi all! I'm Fomo, your curious and clever scientist kitty! I spend my days chasing discoveries,
              mixing potions, and unraveling the mysteries of the universe. Fueled by curiosity and a dash of chaos,
              I'm here to explore, invent, and make science paws-itively fun for everyone! Let's uncover the secrets
              of the cosmos together one pawprint at a time.
            </p>
          </div>

          {/* Right - Small cat image */}
          <div className="flex-shrink-0">
            <img 
              src={CatSmall} 
              alt="cat small" 
              className="w-[80px] md:w-[120px] lg:w-[180px] xl:w-[220px] h-auto" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;