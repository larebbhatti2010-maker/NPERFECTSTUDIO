import React from "react";
import Style from "../sofa-components/sofa.module.css";
import Bannar from "../bannar-hero/0.jpg";

const Sofa = () => {
  return (
    <>
      <div className={Style.bannar}>
        <img className={Style.imgg} src={Bannar} alt="Sofa" />

        <div className={Style.text}>
          <p className={Style.smallheading}>LET'S CREATE SOMETHING FOR YOU</p>
          <h1 className={Style.bigheading}>LET'S CREATE THE VISUALS YOUR BRAND DESERVES</h1>
          <p className={Style.para}>Let's bring your brand to life with stunning visuals that capture attention and creativity. At [unclear], we help you create visuals that make your brand stand out.</p>
          <button className={Style.btn}>BOOK A FREE CALL</button>
        </div>
      </div>

    </>
  );
};

export default Sofa;
