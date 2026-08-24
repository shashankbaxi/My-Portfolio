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
            I'm Shashank Baxi, a MERN Stack Developer focused on building responsive, interactive, and user-friendly web applications using React.js, JavaScript, Node.js, Express.js, MongoDB, and modern web technologies.

I enjoy turning ideas into clean, functional applications by building responsive interfaces, reusable components, and reliable backend APIs. Through projects like FlowBoard, I've gained hands-on experience developing full-stack applications, integrating REST APIs, managing databases, and deploying projects.
          </p>

          <p className="text-slate-400 leading-relaxed mt-4">
            I'm continuously strengthening my development and problem-solving skills, with the goal of contributing to real-world products and building scalable web applications as a software developer.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
