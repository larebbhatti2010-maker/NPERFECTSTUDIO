import React from 'react'
import Style from '../albume/albume.module.css'
import Pic1 from '../bannar-hero/t.jpg'
import Pic2 from '../bannar-hero/1.jpg'
import Pic3 from '../bannar-hero/p1 (1).jpg'
import Pic4 from '../bannar-hero/p1 (2).jpg'
import Pic5 from '../bannar-hero/p1 (3).jpg'
import Pic6 from '../bannar-hero/pic.jpg'
const albume = () => {
  return (
    <>
       <div className={Style.main}>
        <img className={Style.img} src={Pic1} alt="" />
         {/* <img className={Style.img} src={Pic2} alt="" /> */}
          <img className={Style.img} src={Pic3} alt="" />
           <img className={Style.img} src={Pic4} alt="" />
            <img className={Style.img} src={Pic5} alt="" />
             <img className={Style.img} src={Pic6} alt="" />
    </div>


    {/* <h1>hello</h1> */}
    </>
 
  )
}

export default albume