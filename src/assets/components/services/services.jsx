
import React from 'react';
import Style from './services.module.css';
import Img from '../bannar-hero/p1 (2).jpg';

const Services = () => {
  return (
    <section className={Style.section}>

      <header className={Style.header}>
        <p className={Style.P}>
          Lorem, ipsum dolor sit amet consectetur adipisicing.
        </p>

        <h1 className={Style.H1}>OUR SERVICES</h1>
      </header>

      <main className={Style.main}>

        <img
          className={Style.img}
          src={Img}
          alt="Our services"
        />

        <div className={Style.text}>

          <p className={Style.texx}>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Libero qui, obcaecati accusamus, ex cum ea quibusdam
            facilis similique beatae asperiores sunt quis aspernatur,
            suscipit magni aut magnam reprehenderit sed ducimus!
          </p>

          <div className={Style.list}>

            <div className={Style.one}>
              <div className={Style.line1}>
                <p>01</p>
                <h1>Photography</h1>
              </div>
              <hr />
            </div>

            <div className={Style.one}>
              <div className={Style.line1}>
                <p>02</p>
                <h1>Videography</h1>
              </div>
              <hr />
            </div>

            <div className={Style.one}>
              <div className={Style.line1}>
                <p>03</p>
                <h1>Creative Design</h1>
              </div>
              <hr />
            </div>
            

          </div>

        </div>

      </main>
    </section>
  );
};

export default Services;
