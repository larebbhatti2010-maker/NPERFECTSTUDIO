import React from "react";
import Style from "../TESTIMONIALS/TESTIMONIALS.module.css";
import Card from "../CARD/card.jsx";

const TESTIMONIALS = () => {
  return (

    <>
        <section className={Style.section}>
      <h1 className={Style.h1}>THE MOMENTS THAT MATTER MOST AND TURNING THEM INTO TIMELESS</h1>

      <main className={Style.main}>
        <Card />
        <Card />
        <Card />

      </main>
      
    </section>

    {/* <h1>heool</h1> */}

    </>
  );
};

export default TESTIMONIALS;