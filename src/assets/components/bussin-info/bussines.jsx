import React from "react";
import Style from "../bussin-info/bussines.module.css";
import Img from "../bussin-info/business.jpg";

const Bussines = () => {
  return (
    <>
      <section className={Style.section}>

        <img className={Style.img} src={Img} alt="Business studio" />

        <div className={Style.text}>

          <p className={Style.p}>
            KARACHI - PIONEER UNIVERSITY STUDIO
          </p>

          <h1 className={Style.h1}>
            THE CREATIVE VISION BEHIND THE STUDIO
          </h1>

          <p className={Style.para}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt quo dicta nostrum asperiores, facilis mollitia voluptates eveniet aliquam vero hic quia expedita, cumque maiores inventore magnam unde velit voluptate veritatis.
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rem quam placeat voluptas, asperiores, harum consectetur numquam laborum officiis corrupti quia fugit. Numquam veniam earum, quia totam ipsa perferendis error eaque?
            The paragraph is too blurry to transcribe accurately from this image.
          </p>

          <button className={Style.btn}>
            GET IN TOUCH WITH US
          </button>

        </div>
      </section>
      {/* <h1>hello</h1> */}
    </>
  );
};

export default Bussines;