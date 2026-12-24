
import React from "react";
import aboutImg from "../assets/images/kid-2.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="relative z-10 fly-section bg-[#100018] border-y border-[#380047]/30 py-24 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT IMAGE */}
        <div className="relative flex justify-center md:justify-start">
          {/* Glow */}
          <div className="absolute -inset-6 rounded-full bg-[#00EFA5]/10 blur-3xl"></div>

          {/* Image */}
          <img
            src={aboutImg}
            alt="About illustration"
            className="relative w-72 md:w-[360px] rounded-xl animate-float transition-transform duration-300 hover:scale-105 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            About <span className="text-[#00EFA5]">Me</span>
          </h2>

          <p className="text-[#C9B8D8] leading-relaxed">
            I am a Computer Science graduate interested in the connection between business requirements and technology.

My technical background has helped me understand how websites and applications are developed, how different components work together, and how software requirements affect the final product.

I am now focusing on Business Analysis, where I can use this knowledge to understand business problems, gather and document requirements, study existing processes, and work towards clear solutions.


          </p>

          <p className="text-[#C9B8D8]/80 leading-relaxed mt-4">
           As part of my learning, I have worked on project-based case studies where I prepared business and functional requirements, software requirement specifications, use cases, process flows, user stories, and UAT test cases.

I believe a good Business Analyst should understand the problem before suggesting a solution, communicate clearly, and make sure requirements are understood by everyone involved.


          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
