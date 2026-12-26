
import React from 'react';

import Navbar from './assets/components/navbar/navbar';
import Line from './assets/components/runing-line/line';
import Bannar from './assets/components/bannar-hero/bannar';
import Service from './assets/components/services/services'
import Portfolio from './assets/components/PORTFOLIO/portfolio'
import Gpictures from './assets/components/G-PICTURES/Gpicture'
import Bannar2 from './assets/components/bannar-2/bannar-2'
import Bussines  from './assets/components/bussin-info/bussines';
import TESTIMONIALS from './assets/components/TESTIMONIALS/TESTIMONIALS'
import Sofabannar from './assets/components/sofa-components/sofa'
import Follow from './assets/components/FOLLOW THE STUDIO/follow';
import Album from './assets/components/albume/albume'
import Footers from './assets/components/footers/footers'
const App = () => {
  return (
    <>
      <Navbar />
      <Line />
      <Bannar/>
      <Service />
      <Portfolio />
      <Gpictures />
      <Bannar2 />
      <Bussines/>
      <TESTIMONIALS />
      <Sofabannar />
      <Follow  />
      <Album  />
      <Footers/>
    </>
  );
};

export default App;
