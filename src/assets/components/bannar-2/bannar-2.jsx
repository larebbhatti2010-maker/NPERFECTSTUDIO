import React from 'react'
import second from '../bannar-2/bannar-2.module.css'
import Img from '../bannar-2/instagram.jpg'

const bannar2 = () => {
  return (
  <>
<section className={second.section}>
<main className={second.main}>

        <div className={second.text}>
          <p className={second.p}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Doloribus, fugit!
          </p>
            <h1 className={second.h1}>Photography That Captures More Than Just a Moment</h1>
            <p className={second.ttt}>Our photography goes beyond simply taking pictures. We capture gen
              Our photography goes beyond simply taking pictures. We capture genOur photography goes beyond simply taking pictures. We capture genOur photography goes beyond simply taking pictures. We capture genuine emotions, beautiful details, and unforgettable memories. Every photograph tells a story, preserving the moments that matter most and turning them into timeless memories.</p>
            
            <button className={second.button}>BOOK A SESSION TODAY</button>
            </div> 


<div className={second.Img}>
    <img className={second.img} src={Img} alt="" />
</div>
    </main>

</section>
    

  
  
  
  </>
  )
}

export default bannar2