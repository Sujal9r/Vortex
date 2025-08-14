'use client';

import React from 'react';
import '../app/globals.css';

const logos = [
  '/IIFl.png',
  '/Spicejet.png',
  '/Amazon.png',
  '/Tataplay.png',
  '/Zomato.png',
  '/Iifl.png',
  
];

export default function Slider() {
  return (
    <div className="relative overflow-hidden bg-black">
  <div className="absolute left-0 top-0 h-full w-[250px] z-20 bg-gradient-to-l from-transparent to-black" />
  <div className="absolute right-0 top-0 h-full w-[250px] z-20 bg-gradient-to-r from-transparent to-black" />

  {/* <div className="w-full overflow-hidden">
    <div className="flex w-max animate-slide">
      {[...logos, ...logos].map((logo, index) => (
        <img
          key={index}
          src={logo}
          alt={`Logo ${index}`}
          className="h-[50px] mx-10"
        />
      ))}
    </div>
  </div> */}
</div>

  );
}
