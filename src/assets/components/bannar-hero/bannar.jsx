import React from "react";
import Style from "./bannar.module.css";
import Immg from "../bannar-hero/pic.jpg";

const Bannar = () => {
  return (
    <>
      <section className={Style.section}>
        <div className={Style.txt}>
          <p className={Style.txt1}>
            A PERFECT WAY TO SHOW YOUR BRAND'S UNIQUE STORY
          </p>
          <h1 className={Style.h1}>
            At NPERFECTSTUDIO, we create visuals that do more than look good,
            they communicate your value, build trust, and spark connection.
          </h1>
        </div>

        <img className={Style.img} src={Immg} alt="" />
      </section>
      {/* <h1>hello</h1> */}
    </>
  );
};

export default Bannar;
