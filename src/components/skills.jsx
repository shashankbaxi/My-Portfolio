
import React from "react";
import profile from "../assets/images/logo.png";

const outerSkills = [
  "Requirements",
  "BRD",
  "FRD",
  "SRS",
  "Use Cases",
  "User Stories",
  "Acceptance",
  "UAT / RTM",
];

const innerSkills = [
  "SDLC",
  "Agile",
  "Scrum",
  "Process Maps",
  "SQL",
  "Excel",
  "Jira",
  "Draw.io",
];

const technicalSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "Git",
  "GitHub",
  "Vite",
];

const softSkills = [
  "Communication",
  "Problem Solving",
  "Teamwork",
  "Leadership",
  "Time Management",
  "English Communication",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative z-10 reveal overflow-hidden bg-[#0B0010] px-6 py-24 md:px-20"
    >
      <style>{`
        @keyframes outerOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes innerOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @keyframes outerLabel {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @keyframes innerLabel {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .skills-orbit-stage {
          isolation: isolate;
          container-type: inline-size;
        }

        .orbit-track {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          animation: outerOrbit 38s linear infinite;
          pointer-events: none;
        }

        .orbit-track.inner {
          animation-name: innerOrbit;
          animation-duration: 30s;
        }

        .orbit-node {
          position: absolute;
          top: 50%;
          left: 50%;
          transform:
            rotate(var(--angle))
            translateX(var(--radius));
          transform-origin: 0 0;
        }

        .orbit-label {
  position: absolute;
  top: 0;
  left: 0;
  transform:
    translate(-50%, -50%)
    rotate(calc(0deg - var(--angle)));
  transform-origin: center center;
}

        .orbit-label-content {
          display: block;
          width: max-content;
          white-space: nowrap;
          animation: outerLabel 38s linear infinite;
          pointer-events: auto;
        }

        .orbit-track.inner .orbit-label-content {
          animation-name: innerLabel;
          animation-duration: 30s;
        }

        .skills-orbit-stage:hover .orbit-track,
        .skills-orbit-stage:hover .orbit-label-content {
          animation-play-state: paused;
        }

        @media (max-width: 640px) {
          .orbit-track {
            animation-duration: 45s;
          }

          .orbit-track.inner {
            animation-duration: 35s;
          }

          .orbit-label-content {
            animation-duration: 45s;
            font-size: 9px;
            padding: 6px 8px;
          }

          .orbit-track.inner .orbit-label-content {
            animation-duration: 35s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orbit-track,
          .orbit-label-content {
            animation: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#00EFA5]">
            My Expertise
          </p>

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Skills & <span className="text-[#00EFA5]">Knowledge</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#C9B8D8]">
            Combining business analysis expertise with technical
            knowledge to understand requirements, analyze systems
            and contribute to effective business solutions.
          </p>
        </div>

        {/* CIRCULAR ORBIT DESIGN */}
        <div className="skills-orbit-stage relative mx-auto flex aspect-square w-full max-w-[620px] items-center justify-center">

          {/* OUTER BLUE RING */}
          <div
            className="pointer-events-none absolute rounded-full border border-dashed border-[#00D9FF]/50"
            style={{
              width: "82%",
              height: "82%",
            }}
          />

          {/* INNER PURPLE RING */}
          <div
            className="pointer-events-none absolute rounded-full border border-dashed border-[#C000E8]/60"
            style={{
              width: "58%",
              height: "58%",
            }}
          />

          {/* OUTER ORBIT - BUSINESS ANALYSIS SKILLS */}
          <div className="orbit-track">
            {outerSkills.map((skill, index) => {
              const angle =
                index * (360 / outerSkills.length) - 90;

              return (
                <div
                  key={skill}
                  className="orbit-node"
                  style={{
                    "--angle": `${angle}deg`,
                    "--radius": "40cqw",
                  }}
                >
                  <div className="orbit-label">
                    <span className="orbit-label-content rounded-full border border-[#00D9FF]/70 bg-[#100018] px-3 py-2 text-[10px] font-semibold text-[#00D9FF] shadow-[0_0_14px_rgba(0,217,255,0.18)] transition-all duration-300 hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#0B0010] sm:text-xs">
                      {skill}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* INNER ORBIT - METHODOLOGIES AND BA TOOLS */}
          <div className="orbit-track inner">
            {innerSkills.map((skill, index) => {
              const angle =
                index * (360 / innerSkills.length) - 90;

              return (
                <div
                  key={skill}
                  className="orbit-node"
                  style={{
                    "--angle": `${angle}deg`,
                    "--radius": "28cqw",
                  }}
                >
                  <div className="orbit-label">
                    <span className="orbit-label-content rounded-full border border-[#C000E8]/80 bg-[#190023] px-3 py-2 text-[10px] font-semibold text-white shadow-[0_0_14px_rgba(192,0,232,0.2)] transition-all duration-300 hover:border-[#C000E8] hover:bg-[#C000E8] hover:text-white sm:text-xs">
                      {skill}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CENTRE PROFILE IMAGE */}
          <div className="relative z-20 h-20 w-20 overflow-hidden rounded-full border-[3px] border-[#00EFA5] bg-[#190023] shadow-[0_0_30px_rgba(0,239,165,0.3)] sm:h-28 sm:w-28">
            <img
              src={profile}
              alt="Profile"
              className="h-full w-full rounded-full object-cover object-center"
            />
          </div>
        </div>

        {/* TECHNICAL KNOWLEDGE AND PROFESSIONAL SKILLS */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {/* TECHNICAL SKILLS */}
          <div className="rounded-2xl border border-[#380047] bg-[#100018] p-6 transition-all duration-300 hover:border-[#00EFA5]/60">
            <h3 className="mb-5 text-xl font-bold text-white">
              Technical <span className="text-[#00EFA5]">Knowledge</span>
            </h3>

            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[#380047] bg-[#190023] px-4 py-2 text-sm text-[#C9B8D8] transition-all duration-300 hover:border-[#00EFA5] hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* PROFESSIONAL SKILLS */}
          <div className="rounded-2xl border border-[#380047] bg-[#100018] p-6 transition-all duration-300 hover:border-[#C000E8]/70">
            <h3 className="mb-5 text-xl font-bold text-white">
              Professional <span className="text-[#C000E8]">Skills</span>
            </h3>

            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[#380047] bg-[#190023] px-4 py-2 text-sm text-[#C9B8D8] transition-all duration-300 hover:border-[#C000E8] hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
