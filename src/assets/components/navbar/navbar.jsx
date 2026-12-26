
import React from "react";
import Style from "./navbar.module.css";
import Img from "../bannar-hero/bannarHero.png";

const Navbar = () => {
  return (
    <>

    <div className={Style.main}>
  <section className={Style.hero}>
        <img
          className={Style.heroimg}
          src={Img}
          alt="Hands typing on a laptop"
        />
      </section>

      {/* Navbar */}
      <section className={Style.section}>
        <nav>
          <ul className={Style.ul}>
            <li><a href="#home">HOME</a></li>
            <li><a href="#services">SERVICES</a></li>
            <li><a href="#portfolio">PORTFOLIO</a></li>
            <li><a href="#contact">CONTACT</a></li>
          </ul>
        </nav>

        <div className={Style.logo}>
          <h1>NPERFECTSTUDIO</h1>
        </div>

        <div className={Style.butto}>
          <button>BOOK A CALL</button>
        </div>
      </section>

      <hr className={Style.hr} />

      <div className={Style.centerText}>
        <p>A CREATIVE STUDIO BASED IN CALIFORNIA, USA</p>

        <h1>
          CREATIVE SERVICES THAT ELEVATE YOUR BRAND
          VISUALS ONLINE AND BEYOND!
        </h1>

        <div className={Style.button}>
          <button>EXPLORE OUR SERVICES</button>
        </div>
      </div>


    </div>
    
   

    </>
    
    
  );
};



export default Navbar;
