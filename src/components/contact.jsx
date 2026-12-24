
import React from "react";
import contactImg from "../assets/images/kid-3.jpg";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative z-10 fly-section bg-[#100018] border-y border-[#380047]/30 py-24 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT IMAGE */}
        <div className="relative flex justify-center md:justify-start">
          {/* Glow effect */}
          <div className="absolute -inset-6 rounded-full bg-[#C000E8]/10 blur-3xl"></div>

          {/* Image */}
          <img
            src={contactImg}
            alt="Contact illustration"
            className="relative w-64 md:w-[320px] rounded-xl animate-float transition-transform duration-300 hover:scale-105 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Contact <span className="text-[#00EFA5]">Me</span>
          </h2>

          <div className="bg-[#190023] border border-[#380047] rounded-xl p-8 md:p-10 shadow-lg hover:border-[#00EFA5]/60 transition-colors duration-300">
            <p className="text-[#C9B8D8] leading-relaxed max-w-2xl mb-8">
              I am interested in entry-level opportunities in Business Analysis where I can apply my technical knowledge, analytical thinking, and documentation skills while continuing to learn and grow.
            </p> <p>If you are hiring for a Junior Business Analyst, IT Business Analyst, or Business Analyst Trainee role, I would be happy to connect.</p> <br/>
            

            <div className="space-y-4 text-[#C9B8D8]">
              <div>
                <span className="font-medium text-white">Email:</span>{" "}
                <a
                  href="mailto:shashankbaxi1@gmail.com"
                  className="text-[#00EFA5] hover:text-[#C000E8] hover:underline transition-colors"
                >
                  shashankbaxi1@gmail.com
                </a>
              </div>

              <div>
                <span className="font-medium text-white">LinkedIn:</span>{" "}
                <a
                  href="https://www.linkedin.com/in/shashankbaxi16/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00EFA5] hover:text-[#C000E8] hover:underline transition-colors"
                >
                  linkedin.com/in/shashank-baxi
                </a>
              </div>

              <div>
                <span className="font-medium text-white">GitHub:</span>{" "}
                <a
                  href="https://github.com/shashankbaxi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00EFA5] hover:text-[#C000E8] hover:underline transition-colors"
                >
                  github.com/shashankbaxi
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
