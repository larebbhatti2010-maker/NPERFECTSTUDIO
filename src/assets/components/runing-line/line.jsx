import React from 'react';
import Style from './line.module.css';

const services = [
  "PHOTOGRAPHY",
  "VIDEOGRAPHY",
  "GRAPHICS DESIGN",
  "SOCIAL MEDIA MARKETING"
];

const Line = () => {
  return (
    <div className={Style.marquee}>
      <div className={Style.track}>
        {[...services, ...services].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
};

export default Line;