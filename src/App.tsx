import React from 'react';
import Home from "./home.tsx";
import NavBar from "./navbar.tsx";
import SectionBreaker from "./sectionbreaker.tsx";
import Roadmap from "./roadmap.tsx";
import HowToBuy from "./how-to-buy.tsx";
import Tokenomics from "./tokenomics.tsx";
import Footer from "./footer.tsx";

function App() {
  return (
    <>
      <NavBar />
      <Home />
      <SectionBreaker />
      <Roadmap />
      <HowToBuy />
      <Tokenomics />
      <Footer />
    </>
  );
}

export default App;
