"use client";

import React from "react";

export default function AboutSection() {
  return (
    <section id="about" className="w-full bg-white px-6 py-16 md:py-24 text-gray-800">
      <div className="mx-auto max-w-7xl lg:px-8">
        
        {/* Responsive Grid Setup */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Side: Typography Content */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <h3 className="font-serif text-3xl font-light tracking-wide text-[#b59d83] sm:text-4xl md:text-5xl">
              Bespoke event styling, thoughtfully designed to bring your vision to life.
            </h3>
            
            <p className="mt-6 text-sm italic tracking-wide text-gray-500 sm:text-base md:text-lg max-w-2xl lg:max-w-none">
              U Events is a Melbourne-based wedding and event styling company specialising in luxurious, bespoke celebrations. With an eye for detail and a passion for creativity, we transform your vision into beautifully styled, unforgettable experiences.
            </p>

            <div className="mt-8 space-y-6 text-xs font-light leading-relaxed tracking-wider text-gray-600 sm:text-sm max-w-xl lg:max-w-none">
  <p>
  At U Events, we believe every celebration deserves its own identity.
  Combining creativity with refined aesthetics, our team works closely
  with each client to bring their unique vision to life. From intimate
  gatherings to grand celebrations, we create thoughtfully styled
  experiences that reflect your personality.
</p>

<p>
  Our approach goes beyond aesthetics. From the overall event flow to
  the guest experience and the finest details, we carefully consider
  every element to create celebrations that are as seamless as they
  are beautiful.
</p>

<p>
  Driven by passion and a desire to push creative boundaries, we are
  dedicated to delivering exceptional experiences from concept to
  execution. Our purpose is simple: to transform your vision into
  unforgettable moments and lasting memories.
</p>
            </div>
          </div>

          {/* Right Side: Image Showcase */}
          <div className="flex justify-center lg:col-span-5 w-full">
            <div className="relative aspect-[4/5] w-full max-w-[450px] overflow-hidden shadow-xl">
              <img
                src="/pic1.jpg" 
                alt="Beautifully curated luxury event setup with chandeliers"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}