import React from "react";
import ScientistSmall from "./assets/small-scientist.png";
import BuyNowButton from "./assets/buy-now--btn.png";

const HowToBuySection = () => {
  return (
    <section className="relative w-full bg-yellow-400 overflow-hidden py-12 lg:py-16">
      <div className="relative w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 lg:mb-2">
        
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-center mb-3 lg:mb-12 text-black">
          HOW TO BUY
        </h2>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="relative flex flex-row items-stretch gap-6 xl:gap-15 justify-center mb-8">
            
            {/* Scientist Cat - Positioned at bottom left of first card */}
            <div className="absolute left-[10%] xl:left-[12%] 2xl:left-[4%] -bottom-55 z-10">
              <img
                src={ScientistSmall}
                alt="Scientist Cat"
                className="w-[200px] xl:w-[240px] 2xl:w-[280px]"
              />
            </div>

            {/* Phase 01 Card 1 */}
            <div className="bg-pink-200 border-2 border-black p-6 xl:p-12 w-full max-w-[280px] xl:max-w-[370px] shadow-lg relative z-0">
              <h3 className="text-xl xl:text-2xl font-bold mb-4 text-black text-center">
                Phase 01
              </h3>
              <p className="text-sm xl:text-base text-black leading-relaxed text-center">
                Choose a compatible cryptocurrency wallet (like MetaMask or Trust Wallet) and set it up. Make sure your wallet is secure and connected to the network.
              </p>
            </div>

            {/* Phase 01 Card 2 */}
            <div className="bg-pink-200 border-2 border-black p-6 xl:p-11 w-full max-w-[280px] xl:max-w-[370px] shadow-lg">
              <h3 className="text-xl xl:text-2xl font-bold mb-4 text-black text-center">
                Phase 02
              </h3>
              <p className="text-sm xl:text-base text-black leading-relaxed text-center">
                Purchase cryptocurrency (such as Ethereum or the token's native currency) and transfer it to your wallet. This will be used to buy your Fomo tokens. Always double-check the correct network and wallet address!
              </p>
            </div>

            {/* Phase 01 Card 3 */}
            <div className="bg-pink-200 border-2 border-black p-6 xl:p-11 w-full max-w-[280px] xl:max-w-[370px] shadow-lg">
              <h3 className="text-xl xl:text-2xl font-bold mb-4 text-black text-center">
                Phase 03
              </h3>
              <p className="text-sm xl:text-base text-black leading-relaxed text-center">
                Head to the official Fomo token marketplace or a trusted exchange. Connect your wallet, find Fomo tokens, and complete your purchase. Welcome to the Fomo family—time to explore, innovate, and have fun with us.
              </p>
            </div>
          </div>

          {/* Buy Now Button - Desktop */}
          <div className="flex justify-center mt-17">
            <img
              src={BuyNowButton}
              alt="Buy Now"
              className="w-[150px] xl:w-[180px] 2xl:w-[200px] cursor-pointer hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="flex flex-col gap-8 mb-8 pb-25">
            
            {/* Phase 01 Card 1 */}
            <div className="bg-pink-200 border-2 border-black p-15 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-black text-center">
                Phase 01
              </h3>
              <p className="text-sm text-black leading-relaxed text-center mt-8">
                Choose a compatible cryptocurrency wallet (like MetaMask or Trust Wallet) and set it up. Make sure your wallet is secure and connected to the network.
              </p>
            </div>

            {/* Phase 01 Card 2 */}
            <div className="bg-pink-200 border-2 border-black p-15 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-black text-center">
                Phase 01
              </h3>
              <p className="text-sm text-black leading-relaxed text-center mt-8">
                Purchase cryptocurrency (such as Ethereum or the token's native currency) and transfer it to your wallet. This will be used to buy your Fomo tokens. Always double-check the correct network and wallet address!
              </p>
            </div>

            {/* Phase 01 Card 3 with Scientist */}
            <div className="relative">
              <div className="bg-pink-200 border-2 border-black p-15 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-black text-center">
                  Phase 01
                </h3>
                <p className="text-sm text-black leading-relaxed text-center mt-8">
                  Head to the official Fomo token marketplace or a trusted exchange. Connect your wallet, find Fomo tokens, and complete your purchase. Welcome to the Fomo family—time to explore, innovate, and have fun with us.
                </p>
              </div>
              
              {/* Scientist Cat - Mobile position */}
              <div className="absolute -bottom-45 left-2">
                <img
                  src={ScientistSmall}
                  alt="Scientist Cat"
                  className="w-[200px] sm:w-[120px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToBuySection;