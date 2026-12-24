
import React from "react";

const Education = () => {
  return (
    <section
      id="education"
      className="relative z-10 reveal bg-[#0B0010] py-24 px-6 md:px-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-14">
          Education, Internship <span className="text-[#00EFA5]">&</span>{" "}
          Certifications
        </h2>

        <div className="grid md:grid-cols-3 gap-16">
          {/* EDUCATION */}
          <div>
            <h3 className="text-2xl font-semibold text-[#00EFA5] mb-8">
              Education
            </h3>

            <div className="relative border-l border-[#380047] pl-6 space-y-10">
              <div className="relative">
                <h4 className="text-lg text-white font-medium">
                  B.Tech – Computer Science (Data Science)
                </h4>
                <p className="text-[#C9B8D8]">
                  Shri Shankaracharya Technical Campus
                </p>
                <p className="text-[#C9B8D8]/60 text-sm">2022 – 2026 </p>
               <p> CGPA: 7.13/10</p>
              </div>

              <div className="relative">
                <h4 className="text-lg text-white font-medium">
                  Class XII – CBSE
                </h4>
                <p className="text-[#C9B8D8]">Neeraj Public School</p>
                <p className="text-[#C9B8D8]/60 text-sm">2021 – 2022</p>
              </div>
            </div>
          </div>

          {/* INTERNSHIP */}
          <div>
            <h3 className="text-2xl font-semibold text-[#00EFA5] mb-8">
              Internship
            </h3>

            <div className="relative border-l border-[#380047] pl-6 space-y-10">
              <div className="relative">
                <h4 className="text-lg text-white font-medium">
                  Web Development Training (HTML/CSS/JS) - Coincent.ai
                </h4>
                <p className="text-[#C9B8D8]">
                  Learned Front-end Development skills using HTML, CSS, JS and
                  built a responsive web project.
                </p>
                <p className="text-[#C9B8D8]/60 text-sm mt-2">Certificate:</p>
                <a
                  href="https://drive.google.com/file/d/1v2R_UApmflLVdhwL3eOjudrPfNzmIJeb/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 px-4 py-1 bg-[#00EFA5] text-[#0B0010] font-medium text-sm rounded hover:bg-[#C000E8] hover:text-white transition-colors"
                >
                  View
                </a>
              </div>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div>
            <h3 className="text-2xl font-semibold text-[#00EFA5] mb-8">
              Certifications
            </h3>

            <div className="relative border-l border-[#380047] pl-6 space-y-10">

              <div className="relative">
                <p className="text-[#C9B8D8]">
                  The Complete Business Analyst Course: Zero to Job Ready
                </p>
                <a
                  href="https://drive.google.com/file/d/16oZTq0vTNIgM_mlcH7-3hOwvLdZTIVAF/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 px-4 py-1 bg-[#00EFA5] text-[#0B0010] font-medium text-sm rounded hover:bg-[#C000E8] hover:text-white transition-colors"
                >
                  View
                </a>
              </div>



              <div className="relative">
                <p className="text-[#C9B8D8]">
                  Deloitte Australia – Data Analytics Job Simulation (Forage)
                </p>
                <a
                  href="https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_mq7NgBDGXq73RAxoN_1749535972936_completion_certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 px-4 py-1 bg-[#00EFA5] text-[#0B0010] font-medium text-sm rounded hover:bg-[#C000E8] hover:text-white transition-colors"
                >
                  View
                </a>
              </div>

            
              <div className="relative">
                <p className="text-[#C9B8D8]">
                  React JS Fundamentals – EdQuest
                </p>
                <a
                  href="https://drive.google.com/file/d/1izK9gljLpK7usP_ae9RClAk_Bylxhabj/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 px-4 py-1 bg-[#00EFA5] text-[#0B0010] font-medium text-sm rounded hover:bg-[#C000E8] hover:text-white transition-colors"
                >
                  View
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
