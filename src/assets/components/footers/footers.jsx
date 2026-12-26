import React from 'react'
import second from "../footers/footers.module.css"
const footers = () => {
  return (
    <div className={second.main}>

      <div className={second.part1}>
        <h1>GET IN TOUCH</h1>
        <ul className={second.ul}>

          <li><a href=''>About</a></li>
              <li><a href=''>Portfolio</a></li>
                  <li><a href=''>Services</a></li>
                      <li><a href=''>Contact</a></li>
        </ul>
  </div>

     <hr />


     <div className={second.part2}>
      <p className={second.smallheading}>The paragraph below is too blurry to transcribe accurately.</p>
      <h1 className={second.h1}>NPERFECTSTUDIO</h1>
      <p className={second.underlogo}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis sequi nobis 
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis sequi nobis 
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officiis sequi nobis 
      </p>

     </div>

   <hr />

   <div className={second.part3}>
    <h1>LET'S WORK TOGETHER</h1>
    <p className={second.pp}>Have a project in mind? Let's create something beautiful together. Get in touch and let's bring your vision to life.</p>
    <button className={second.btn}>BOOK A PROJECT</button>
   </div>



    
      
    </div>
  )
}

export default footers
