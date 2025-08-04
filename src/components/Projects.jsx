import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tag from "./Tag";
import Filters from "./Filters";
import Heading from "./Heading";
import omniBlueprint from "../assets/images/omni-blueprint.png";
import nouvlair from "../assets/images/nouvlair.png";
import iTicket from "../assets/images/iTicket.png";
import { ReactComponent as GithubIcon } from "../assets/icons/Github.svg";
import { ReactComponent as OpenIcon } from "../assets/icons/Open.svg";

export default function Projects() {
  const [selectedTags, setSelectedTags] = useState(["All Projects"]);

  const projects = [
    {
      name: "Omni-Blueprint",
      description:
        "A developer tool that automates writing data model code for multiple languages.",
      image: omniBlueprint,
      tags: ["Solo", "Python", "TypeScript"],
      github: "Private",
      liveDemo: "https://www.npmjs.com/package/omni-blueprint",
    },
    {
      name: "Nouvlair",
      description:
        "A learning platform to make tracking student's progress easier.",
      image: nouvlair,
      tags: ["Collaboration", "React", "Laravel"],
      github: "Private",
      liveDemo: "Unavailable",
    },
    {
      name: "iTicket",
      description:
        "A platform for managing technical support and equipment interventions.",
      image: iTicket,
      tags: ["Solo", "Angular"],
      github: "https://github.com/Darko0019/iTicket",
      liveDemo: "Unavailable",
    },
  ];

  const tags = [
    "All Projects",
    "Solo",
    "Collaboration",
    "React",
    "Angular",
    "Laravel",
    "Python",
    "TypeScript",
  ];

  const handleTagClick = (tag) => {
    if (tag === "All Projects") {
      setSelectedTags(["All Projects"]);
    } else {
      const newSelectedTags = selectedTags.includes("All Projects")
        ? [tag]
        : selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag];

      setSelectedTags(
        newSelectedTags.length === 0 ? ["All Projects"] : newSelectedTags
      );
    }
  };

  const filteredProjects = selectedTags.includes("All Projects")
    ? projects
    : projects.filter((project) =>
        project.tags.some((tag) => selectedTags.includes(tag))
      );

  const isTagSelected = (tag) => selectedTags.includes(tag);

  return (
    <div className="w-full flex flex-col relative">
      <Heading fLetter="P" rest="rojects" className="mx-auto" />

      <div className="fixed left-8 top-[50vh] transform -translate-y-1/2 z-50 max-w-45 transition-all duration-300 ease-in-out">
        <Filters
          filters={tags}
          onClick={handleTagClick}
          isSelected={isTagSelected}
        />
      </div>

      <div className="w-full flex justify-center -mt-5">
        <motion.div
          className="projects grid grid-cols-1 lg:grid-cols-2 max-w-[100%] pl-50"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, index) => (
              <motion.div
                key={p.name}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{
                  duration: 0.5,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  layout: { duration: 0.4, ease: "easeInOut" },
                }}
                className="project group hover:cursor-pointer scale-85 bg-[var(--secondary)]/5 w-full max-w-[500px] h-[450px] border-[#553E7D] border-1 rounded-[15px] overflow-hidden transition-all duration-300 ease-in-out hover:border-[var(--secondary)] hover:shadow-[0_0_20px_rgba(120,47,245,0.4)]"
              >
                <div className="image h-[215px] overflow-hidden relative">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full transition-transform duration-300 ease-in-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out"></div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out translate-y-2 group-hover:translate-y-0">
                    View details
                  </div>
                </div>

                <div className="flex flex-col items-start py-7 px-10 gap-3">
                  <span className="project-name text-xl font-semibold">
                    {p.name}
                  </span>

                  <div className="tags flex gap-3">
                    {p.tags.map((tag, tagIndex) => (
                      <span key={tagIndex}>
                        <Tag tag={tag} />
                      </span>
                    ))}
                  </div>

                  <p className="description text-color font-extralight">
                    {p.description}
                  </p>

                  <div className="flex gap-7 text-sm mt-2">
                    <div className="relative group">
                      <a
                        href={p.github === "Private" ? "#" : p.github}
                        className={`flex items-center gap-1 transition-all duration-300 ease-in-out ${
                          p.github === "Private"
                            ? "cursor-not-allowed text-gray-500 hover:text-gray-500 hover:scale-100 hover:font-normal"
                            : "hover:text-[var(--primary)] hover:stroke-1 hover:font-medium hover:scale-110"
                        }`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GithubIcon />
                        Code
                      </a>
                      <span
                        className={`absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap
                      bg-black text-white text-xs px-2 py-1 rounded opacity-0 
                        transition-opacity duration-300 z-50 pointer-events-none
                        ${
                          p.github === "Private"
                            ? "group-hover:opacity-100"
                            : ""
                        }`}
                      >
                        Repo is private
                      </span>
                    </div>

                    <div className="relative group">
                      <a
                        href={p.liveDemo === "Unavailable" ? "#" : p.liveDemo}
                        className={`flex items-center gap-1 transition-all duration-300 ease-in-out ${
                          p.liveDemo === "Unavailable"
                            ? "cursor-not-allowed text-gray-500 hover:text-gray-500 hover:scale-100 hover:font-normal"
                            : "hover:text-[var(--primary)] hover:stroke-1 hover:font-medium hover:scale-110"
                        }`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <OpenIcon />
                        Live demo
                      </a>
                      <span
                        className={`absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap
                      bg-black text-white text-xs px-2 py-1 rounded opacity-0 
                        transition-opacity duration-300 z-50 pointer-events-none
                        ${
                          p.liveDemo === "Unavailable"
                            ? "group-hover:opacity-100"
                            : ""
                        }`}
                      >
                        Unavailable
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
