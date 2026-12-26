import React from 'react'
import Style from '../G-PICTURES/G.module.css'
import pic1 from '../bannar-hero/p1 (1).jpg'
import pic2 from '../bannar-hero/p1 (2).jpg'
import pic3 from '../bannar-hero/p1 (3).jpg'
const Gpicture = () => {
  return (
<>
<div className={Style.main}>
    <div className={Style.picture1}>
        <img className={Style.img} src={pic1} alt="" />
        <h1>Photography</h1>
    </div>

     <div className={Style.picture1}>
        <img  className={Style.img} src={pic2} alt="" />
        <h1>Videography</h1>
    </div>

     <div className={Style.picture1}>
        <img  className={Style.img} src={pic3} alt="" />
        <h1>Photography</h1>
    </div>
</div>


</>
  )
}

export default Gpicture