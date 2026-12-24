import React from "react";
import travelImg from "../assets/images/travel.jpg";
import taskImg from "../assets/images/task.jpg";

const projects = [
  {
    title: "FlowBoard – Business Analysis Case Study",
    description:
      "An end-to-end Business Analysis case study of a task management application. Focuses on requirements analysis, BRD, FRD, SRS, use case modelling, process flows, Agile user stories, acceptance criteria, RTM, and UAT documentation.",
    image: taskImg,
    demo: "https://flowboard-orcin.vercel.app/",
    github:
      "https://github.com/shashankbaxi/FlowBoard-business-analysis",
  },
  {
    title: "TravelPace – Business Analysis Case Study",
    description:
      "A Business Analysis case study of a travel website, covering application analysis, business and functional requirements, system specifications, use case documentation, process modelling, user stories, requirements traceability, and UAT test cases.",
    image: travelImg,
    demo: "https://travel-pace.vercel.app/",
    github:
      "https://github.com/shashankbaxi/TravelPace-business-analysis",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative z-10 reveal bg-[#100018] border-y border-[#380047]/30 py-24 px-6 md:px-20"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          <span className="text-[#00EFA5]">Business Analysis</span>{" "}
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#190023] border border-[#380047] rounded-2xl p-6 hover:border-[#00EFA5] hover:shadow-[0_0_25px_rgba(0,239,165,0.1)] transition-all duration-300 shadow-lg"
            >
              {/* Project Image */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="text-[#C9B8D8]/80 mt-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#00EFA5] text-[#0B0010] font-semibold rounded-lg hover:bg-[#C000E8] hover:text-white transition-all duration-300"
                  >
                    View BA Documentation
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 border border-[#00EFA5] text-[#00EFA5] rounded-lg hover:bg-[#00EFA5] hover:text-[#0B0010] transition-all duration-300"
                  >
                    View Live Application
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;