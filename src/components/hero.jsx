
import React from "react";
import profile from "../assets/images/kid.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative z-10 min-h-screen bg-gradient-to-br from-[#0B0010] via-[#190023] to-[#0B0010] flex items-center px-6 md:px-20 py-16 md:py-0"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        {/* LEFT CONTENT */}
        <div className="space-y-5 md:space-y-6 md:pr-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Hi, I’m <span className="text-[#00EFA5]">Shashank Baxi</span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl text-[#C9B8D8] font-medium">
             IT Business Analyst
          </h2>

          <p className="text-[#C9B8D8] leading-relaxed max-w-xl">
            I am an IT Business Analyst with a Computer Science background, focused on understanding business requirements, analysing processes, and translating needs into clear functional solutions. I combine technical knowledge with analytical thinking to bridge the gap between business and technology.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-3">
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-[#00EFA5] text-[#0B0010] font-semibold hover:bg-[#C000E8] hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(0,239,165,0.2)]"
            >
              Hire Me
            </a>

            <a
              href="/Shashank-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-[#00EFA5] text-[#00EFA5] font-medium hover:bg-[#00EFA5] hover:text-[#0B0010] transition-all duration-300"
            >
              Resume
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end mt-6 md:mt-0">
          <img
            src={profile}
            alt="Developer Illustration"
            className="w-72 sm:w-80 md:w-[400px] md:-ml-16 drop-shadow-[0_25px_45px_rgba(192,0,232,0.3)] animate-float"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
