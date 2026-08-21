import React from "react";
import aboutImg from "../assets/images/kid-2.jpg";
<img loading="lazy" decoding="async" />;

const About = () => {
  return (
    <section
      id="about"
      className="fly-section bg-slate-900 py-24 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT IMAGE */}
        <div className="relative flex justify-center md:justify-start">
          {/* Glow */}
          <div
            className="absolute -inset-6 rounded-full
               bg-indigo-500/20 blur-3xl"
          ></div>

          {/* Image */}
          <img
            src={aboutImg}
            alt="About illustration"
            className="
    relative
    w-72 md:w-[360px]
    rounded-xl
    animate-float
    transition-transform duration-300
    hover:scale-105
    shadow-[0_20px_40px_rgba(0,0,0,0.4)]
  "
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            About Me
          </h2>

          <p className="text-slate-300 leading-relaxed">
            I’m Shashank Baxi, a Frontend Developer focused on building responsive, interactive, and user-friendly web applications with React.js, JavaScript, Tailwind CSS, and modern web technologies.

I enjoy turning ideas and designs into clean, functional interfaces while focusing on responsive design, reusable components, and maintainable code. Through projects like FlowBoard, I’ve also gained hands-on experience with backend technologies such as Node.js, Express.js, and MongoDB.
          </p>

          <p className="text-slate-400 leading-relaxed mt-4">
            I’m continuously improving my development and problem-solving skills, with the goal of growing into a strong Full-Stack Developer by contributing to real-world products and building scalable applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
