import React from "react";
import RBG from "./assets/R-BG.png";
import LBG from "./assets/L-BG.png";
import NCat from "./assets/n-cat.png";
import Notice from "./assets/notice.png";
import Lence from "./assets/lence.png";
import FomoFamily from "./assets/Fomo-family.png";
import Mobilecat from "./assets/mobilecat.svg";
import Lencemobile from "./assets/lencemobile.svg";
import Leftarrow from "./assets/l-arrow.png";
import Rightarrow from "./assets/r-arrow.png";

const RoadmapSection = () => {
  return (
    <section className="relative w-full bg-white lg:bg-pink-200 overflow-hidden">
      <div className="relative w-full max-w-[1920px] mx-auto">
        
        {/* Backgrounds */}
        <img
          src={LBG}
          alt="Left Background"
          className="absolute z-[1] hidden lg:block"
          style={{
            width: "130%",
            height: "80%",
            top: "-15%",
            left: "-8%",
          }}
        />
        <img
          src={RBG}
          alt="Right Background"
          className="absolute bottom-0 right-0 z-[1] hidden lg:block"
          style={{
            width: "130%",
            height: "80%",
            bottom: "-20%",
          }}
        />

        {/* Mobile Backgrounds */}
        <img
          src={LBG}
          alt="Left Background Mobile"
          className="absolute z-[1] block lg:hidden"
          style={{
            width: "100%",
            height: "55%",
            top: "-10%",
            left: "-8%",
          }}
        />
        <img
          src={RBG}
          alt="Right Background Mobile"
          className="absolute bottom-0 z-[1] block lg:hidden"
          style={{
            width: "100%",
            height: "75%",
            bottom: "-10%",
          }}
        />

        {/* Content */}
        <div className="relative z-[2] flex flex-col gap-10 px-4 sm:px-6 lg:px-12 xl:px-20 py-10 lg:py-20 pb-2">
          
          {/* Top Section */}
          <div className="flex flex-col items-center text-center lg:flex-row lg:items-start lg:text-left lg:justify-between lg:gap-8">
            
            {/* ROADMAP Title */}
            <div className="w-full lg:w-auto flex flex-col items-center lg:items-start mb-6 lg:mb-0">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-6 lg:mb-8 text-black lg:self-start">
                ROADMAP
              </h2>

              {/* Mobile Notice */}
              <div className="relative flex items-center justify-center lg:hidden">
                <img
                  src={Leftarrow}
                  alt="Left Arrow"
                  className="absolute left-[-30px] w-[30px]"
                />
                <img
                  src={Notice}
                  alt="Notice"
                  className="w-[300px] sm:w-[320px]"
                />
                <img
                  src={Rightarrow}
                  alt="Right Arrow"
                  className="absolute right-[-30px] w-[30px]"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-4 text-[12px] sm:text-[14px] leading-relaxed ">
                  <h3 className="font-bold mb-2">Phase 01</h3>
                  <p>
                    Fomo’s journey begins! Introduce our curious kitty scientist
                    to the world, building a vibrant community of like-minded
                    adventurers who share a love for science, discovery, and
                    innovation. Expect fun content, early sneak peeks, and the
                    launch of Fomo’s unique collectible series.
                  </p>
                </div>
              </div>

              {/* Mobile Cat and Lence aligned left */}
              <div className="w-full flex flex-col items-start lg:hidden mb-6">
                <img
                  src={Mobilecat}
                  alt="Mobile Cat"
                  className="w-[200px] sm:w-[220px]"
                />
                <img
                  src={Lencemobile}
                  alt="Magnifying Glass Mobile"
                  className="w-[200px] sm:w-[140px]"
                />
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:gap-8 lg:flex-1 lg:justify-between">
              
              {/* Scientist Cat and Lense (hidden on mobile) */}
              <div className="relative lg:flex-shrink-0 mt-16 lg:mt-24 xl:mt-32 -ml-[400px]">
                <img
                  src={NCat}
                  alt="Scientist Cat"
                  className="hidden lg:block w-[280px] sm:w-[260px] lg:w-[300px] xl:w-[350px] 2xl:w-[600px] mb-6 lg:mb-0"
                />
                <div className="absolute left-1/2  transform -translate-x-1/2 bottom-[-250px]">
                  <img
                    src={Lence}
                    alt="Buy Now"
                    className="hidden lg:block w-[180px] xl:w-[200px] 2xl:w-[250px] mt-10 "
                  />
                  <div className="absolute top-1/2 left-2/3 transform -translate-x-1/2 -translate-y-1/2 text-[20px] xl:text-[24px] 2xl:text-[30px] font-bold text-black">
                    Buy Now
                  </div>
                </div>
              </div>

              {/* Notice Paper desktop with arrows & text */}
              <div className="hidden lg:flex lg:justify-center lg:items-start lg:flex-shrink-0 lg:mt-8 xl:mt-12 relative">
                <img
                  src={Leftarrow}
                  alt="Left Arrow"
                  className="absolute left-[-50px] top-1/2 -translate-y-1/2 w-[40px] xl:w-[50px]"
                />
                <img
                  src={Notice}
                  alt="Notice"
                  className="w-[280px] xl:w-[320px] 2xl:w-[580px]"
                />
                <img
                  src={Rightarrow}
                  alt="Right Arrow"
                  className="absolute right-[-50px] top-1/2 -translate-y-1/2 w-[40px] xl:w-[50px]"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 py-6 text-[14px] xl:text-[16px] 2xl:text-[18px] leading-relaxed text-center">
                  <h3 className="font-bold mb-2">Phase 01</h3>
                  <p>
                    Fomo’s journey begins! Introduce our curious kitty scientist
                    to the world, building a vibrant community of like-minded
                    adventurers who share a love for science, discovery, and
                    innovation. Expect fun content, early sneak peeks, and the
                    launch of Fomo’s unique collectible series.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section overlapping RBG */}
          <div className="relative w-full text-center lg:text-right -mt-20 lg:-mt-40 z-[3]">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-8 text-black text-end">
              MEET<br /> FOMO FAMILY
            </h2>
            <div className="flex justify-center lg:justify-end">
              <img
                src={FomoFamily}
                alt="Fomo Family"
                className="w-full max-w-[350px] sm:max-w-[400px] lg:max-w-[500px] xl:max-w-[600px] 2xl:max-w-[700px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
