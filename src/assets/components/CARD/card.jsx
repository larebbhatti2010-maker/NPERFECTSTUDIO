import React from "react";

import Style from "../CARD/card.module.css";
import Img from "../bannar-hero/p1 (2).jpg";
const Card = () => {
  return (
    <div className={Style.card1}>

      <div className={Style.imgg}>
  <img className={Style.img} src={Img} alt="" />
      </div>
    
      <h1>Clara King</h1>

      <p className={Style.para}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere quod
        tempore hic ipsa dicta accusantium iure excepturi obcaecati qui
      
      </p>
    </div>
  );
};

export default Card;
