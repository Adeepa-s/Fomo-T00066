import React from "react"; 
import CatWithTable from "./assets/cat-scientist.png"; 
import CatWithTableMobile from "./assets/cat-scientist-mobile.png";
import BG from "./assets/bg-window.png"; 
import BGMobile from "./assets/bg-mobile.png";
import Buy from "./assets/buy.png"; 
import Telegram from "./assets/telegram.png"; 
import XIcon from "./assets/x.png"; 
import Chart from "./assets/chart.png"; 
import Info from "./assets/info.png"; 
import Title from "./assets/FOMO-LAB.png"; 
import Atom from "./assets/atom.png"; 
import CatSmall from "./assets/cat-small.png"; 
import FomoTitle from "./assets/FOMO.png";
import Pinkbar from "./assets/pink-bar.png";

const Home: React.FC = () => { 
  const contractAddress = "0xb612bfc5ce2fb1337bd29f5af24ca85dbb181ce2"; 

  const copyToClipboard = () => { 
    navigator.clipboard.writeText(contractAddress); 
  }; 

  return ( 
    <div className="min-h-screen bg-[#3C3F54] overflow-x-hidden"> 
      {/* -------------------- TOP SECTION -------------------- */} 
      <div className="relative w-full max-w-[1920px] mx-auto"> 
        {/* Background - Desktop Layout */} 
        <div className="relative w-full hidden lg:block bg-light-animate"> 
          <img src={BG} alt="bg" className="w-full h-auto object-cover pointer-events-none" /> 
          
          {/* Desktop Content overlay */} 
          <div className="absolute inset-0"> 
            {/* Welcome text */} 
            <div className="absolute top-10 xl:top-10 left-0 right-0 text-center"> 
              <p className="uppercase tracking-widest text-gray-800 text-lg xl:text-2xl 2xl:text-5xl font-bold"> 
                Welcome to 
              </p> 
            </div> 

            {/* Title */} 
            <div className="absolute top-20 xl:top-40 left-0 right-0 flex justify-center"> 
              <img src={Title} alt="FOMO LAB Title" className="w-[300px] xl:w-[400px] 2xl:w-[760px] mx-auto fomo-title-animate" /> 
            </div> 

            {/* Social icons left (Telegram + X) */} 
            <div className="absolute left-10 2xl:left-80 top-[300px] xl:top-[420px] flex gap-6 xl:gap-8 social-icons-left"> 
              <img src={Telegram} alt="tg" className="w-[50px] xl:w-[70px] 2xl:w-[106px] cursor-pointer hover:scale-110 transition-transform" /> 
              <img src={XIcon} alt="x" className="w-[50px] xl:w-[70px] 2xl:w-[106px] cursor-pointer hover:scale-110 transition-transform" /> 
            </div> 

            {/* Social icons right (Chart + Info) */} 
            <div className="absolute right-10 2xl:right-50 top-[300px] xl:top-[420px] flex gap-6 xl:gap-8 social-icons-right"> 
              <img src={Chart} alt="chart" className="w-[50px] xl:w-[70px] 2xl:w-[106px] cursor-pointer hover:scale-110 transition-transform" /> 
              <img src={Info} alt="info" className="w-[50px] xl:w-[70px] 2xl:w-[106px] cursor-pointer hover:scale-110 transition-transform" /> 
            </div> 

            {/* Cat + Table */} 
            <div className="absolute left-0 right-0 top-[250px] xl:top-[340px] 2xl:top-[280px] flex justify-center"> 
              <div className="relative"> 
                <img src={CatWithTable} alt="cat with table" className="w-[280px] sm:w-[350px] md:w-[400px] lg:w-[700px] xl:w-[900px] 2xl:w-[1250px] h-auto cat-scientist-animate" /> 
                {/* Buy Now on table */} 
                <div className="absolute bottom-[31%] left-[20%] xl:left-[10%]"> 
                  <img src={Buy} alt="Buy" className="w-[80px] xl:w-[120px] 2xl:w-[180px]" /> 
                </div> 
              </div> 
            </div> 
          </div> 
        </div> 

        {/* Mobile/Tablet Layout */} 
        <div className="relative w-full lg:hidden"> 
          <img src={BGMobile} alt="bg" className="w-full h-auto min-h-[400px] md:min-h-[500px] object-cover pointer-events-none" /> 
          
          {/* Mobile Content overlay */} 
          <div className="absolute inset-0 flex flex-col items-center justify-start pt-10 md:pt-8"> 
            {/* Welcome text */} 
            <div className="text-center mb-20 md:mb-6"> 
              <p className="uppercase tracking-widest text-gray-800 text-sm md:text-xl font-bold px-4"> 
                Welcome to 
              </p> 
            </div> 

            {/* Title */} 
            <div className="flex justify-center mb-4 md:mb-8 px-4"> 
              <img src={Title} alt="FOMO LAB Title" className="w-[500px] md:w-[250px] mx-auto fomo-title-animate" /> 
            </div> 

            {/* Buy Now button (mobile only) */} 
            <div className="flex justify-center mb-4 md:mb-6 px-4"> 
              <img src={Buy} alt="buy" className="w-[80px] md:w-[120px]" /> 
            </div> 

            {/* Social icons */} 
            <div className="flex justify-center gap-3 md:gap-6 mb-4 md:mb-8 px-4"> 
              <img src={Telegram} alt="tg" className="w-[35px] md:w-[50px] cursor-pointer hover:scale-110 transition-transform" /> 
              <img src={XIcon} alt="x" className="w-[35px] md:w-[50px] cursor-pointer hover:scale-110 transition-transform" /> 
              <img src={Chart} alt="chart" className="w-[35px] md:w-[50px] cursor-pointer hover:scale-110 transition-transform" /> 
              <img src={Info} alt="info" className="w-[35px] md:w-[50px] cursor-pointer hover:scale-110 transition-transform" /> 
            </div> 

            {/* Cat + Table */} 
            <div className="flex justify-center items-end w-full" style={{ minHeight: '200px' }}> 
              <img src={CatWithTableMobile} alt="cat with table" className="w-full h-auto m-0 p-0 mt-45 md:mt-40 cat-scientist-animate" /> 
            </div> 
          </div> 
        </div> 
      </div> 

      {/* -------------------- CONTRACT BAR -------------------- */}
      <div className="relative mt-[-100px] md:mt-12 lg:mt-32 xl:-mt-10 flex justify-center z-10 px-4 sm:px-6 md:px-8"> 
        <div className="relative w-full max-w-[1400px]">
          {/* Pinkbar background */}
          <img
            src={Pinkbar}
            alt="Pink Bar Background"
            className="w-full h-auto min-h-[60px] object-cover rounded-xl sm:rounded-2xl"
          />

          {/* Contract text and button overlay */}
          <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6 md:px-8 py-2 sm:py-3">
            <p className="text-black text-xs sm:text-sm md:text-base lg:text-lg font-semibold truncate">
              Contract Address: {contractAddress}
            </p>
            <button
              onClick={copyToClipboard}
              className="flex-shrink-0 bg-[#33C37E] text-white px-2 sm:px-3 md:px-4 lg:px-6 py-1 sm:py-1.5 md:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm md:text-base font-medium hover:bg-[#2ba869] transition-colors border-[#000000] border shadow-md hover:shadow-xl"
            >
              Copy
            </button>
          </div>
        </div>
      </div>

      {/* -------------------- BOTTOM SECTION -------------------- */} 
      <div className="w-full py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-4 sm:px-6 md:px-8 -mt-4 sm:mt-8 md:mt-10 lg:mt-12 max-w-[1920px] mx-auto"> 
        <div className="max-w-7xl mx-auto"> 
          {/* Mobile Layout */} 
          <div className="flex flex-col lg:hidden items-center text-center space-y-4 md:space-y-6 relative"> 
            <div className="relative w-full flex justify-center"> 
              <div className="absolute top-0 left-4 md:left-8"> 
                <img src={Atom} alt="atom" className="w-[110px] md:w-[80px]" /> 
              </div> 
              <img src={FomoTitle} alt="FOMO title" className="w-[300px] md:w-[150px] mt-20 md:mt-6" /> 
            </div> 
            
            <div className="max-w-lg md:max-w-2xl px-12 mt-6 md:mt-8"> 
              <p className="text-white text-md md:text-lg leading-relaxed"> 
                Hi all! I'm Fomo, your curious and clever scientist kitty! I spend 
                my days chasing discoveries, mixing potions, and unraveling the 
                mysteries of the universe. Fueled by curiosity and a dash of chaos, 
                I'm here to explore, invent, and make science paws-itively fun for 
                everyone! Let's uncover the secrets of the cosmos together one pawprint 
                at a time. 
              </p> 
            </div> 

            <div className="relative w-full flex justify-center mt-35 md:mt-8"> 
              <div className="absolute bottom-0 right-15 md:right-8"> 
                <img src={CatSmall} alt="cat small" className="w-[150px] md:w-[120px]" /> 
              </div> 
              <div className="h-[80px] md:h-[120px] w-full"></div> 
            </div> 
          </div> 

          {/* Desktop Layout (Horizontal) */} 
          <div className="hidden lg:flex items-center justify-between gap-8 xl:gap-39"> 
            <div className="flex-shrink-0"> 
              <img src={Atom} alt="atom" className="w-[100px] xl:w-[120px] 2xl:w-[250px]" /> 
            </div> 
            <div className="flex-1 text-center"> 
              <img src={FomoTitle} alt="FOMO title" className="w-[180px] xl:w-[200px] 2xl:w-[350px] mx-auto mb-4 xl:mb-6" /> 
              <p className="text-white text-base xl:text-lg 2xl:text-xl leading-relaxed max-w-3xl mx-auto"> 
                Hi all! I'm Fomo, your curious and clever scientist kitty! I spend 
                my days chasing discoveries, mixing potions, and unraveling the 
                mysteries of the universe. Fueled by curiosity and a dash of chaos, 
                I'm here to explore, invent, and make science paws-itively fun for 
                everyone! Let's uncover the secrets of the cosmos together one pawprint 
                at a time. 
              </p> 
            </div> 
            <div className="flex-shrink-0"> 
              <img src={CatSmall} alt="cat small" className="w-[100px] xl:w-[120px] 2xl:w-[300px]" /> 
            </div> 
          </div> 
        </div> 
      </div> 
    </div> 
  ); 
}; 

export default Home;