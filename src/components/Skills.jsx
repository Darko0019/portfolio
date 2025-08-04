import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Heading from "./Heading";
import Skill from "./Skill";
import Filters from "./Filters";
import htmlLogo from "../assets/images/html.png";
import cssLogo from "../assets/images/css.png";
import jsLogo from "../assets/images/js.png";
import tsLogo from "../assets/images/ts.png";
import pythonLogo from "../assets/images/python.png";
import phpLogo from "../assets/images/php.png";
import reactLogo from "../assets/images/react.png";
import angularLogo from "../assets/images/angular.png";
import expressLogo from "../assets/images/express.png";
import nodeLogo from "../assets/images/nodejs.png";
import laravelLogo from "../assets/images/laravel.png";
import mysqlLogo from "../assets/images/mysql.png";
import mongodbLogo from "../assets/images/mongodb.png";
import figmaLogo from "../assets/images/figma.png";
import motionLogo from "../assets/images/motion.png";
import githubLogo from "../assets/images/github.png";
import gitLogo from "../assets/images/git.png";
import reduxLogo from "../assets/images/redux.png";
import postmanLogo from "../assets/images/postman.png";
import vscLogo from "../assets/images/vsc.png";
import jiraLogo from "../assets/images/jira.png";
import tailwindLogo from "../assets/images/tailwind.png";
import bootstrapLogo from "../assets/images/bootstrap.png";

const Skills = () => {
  const tags = [
    "All",
    "Languages",
    "Backend",
    "Frontend",
    "Databases",
    "Tools",
  ];

  const [toggle, setToggle] = useState(false);
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    const interval = setInterval(() => {
      setToggle((prev) => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const skills = [
    {
      name: "HTML/CSS",
      percentage: 95,
      image: toggle ? cssLogo : htmlLogo,
      tag: "Languages",
    },
    {
      name: "JS/TS",
      percentage: 90,
      image: toggle ? tsLogo : jsLogo,
      tag: "Languages",
    },
    {
      name: "Tailwind CSS",
      percentage: 85,
      image: tailwindLogo,
      tag: "Frontend",
    },
    {
      name: "Bootstrap 5",
      percentage: 85,
      image: bootstrapLogo,
      tag: "Frontend",
    },
    {
      name: "Framer Motion",
      percentage: 80,
      image: motionLogo,
      tag: "Frontend",
    },
    { name: "Python", percentage: 85, image: pythonLogo, tag: "Languages" },
    { name: "PHP", percentage: 85, image: phpLogo, tag: "Languages" },
    { name: "React.js", percentage: 85, image: reactLogo, tag: "Frontend" },
    { name: "Angular", percentage: 80, image: angularLogo, tag: "Frontend" },
    { name: "Laravel", percentage: 85, image: laravelLogo, tag: "Backend" },
    { name: "Node.js", percentage: 80, image: nodeLogo, tag: "Backend" },
    { name: "Express.js", percentage: 80, image: expressLogo, tag: "Backend" },
    { name: "MySQL", percentage: 80, image: mysqlLogo, tag: "Databases" },
    { name: "MongoDB", percentage: 75, image: mongodbLogo, tag: "Databases" },
    { name: "VS Code", percentage: 95, image: vscLogo, tag: "Tools" },
    { name: "Figma", percentage: 95, image: figmaLogo, tag: "Tools" },

    {
      name: "Git/GitHub",
      percentage: 90,
      image: toggle ? gitLogo : githubLogo,
      tag: "Tools",
    },
    { name: "Redux", percentage: 75, image: reduxLogo, tag: "Frontend" },
    { name: "Postman", percentage: 80, image: postmanLogo, tag: "Tools" },
    { name: "Jira", percentage: 75, image: jiraLogo, tag: "Tools" },
  ];

  const handleTagClick = (tag) => {
    setSelectedTag(tag);
  };

  const isTagSelected = (tag) => {
    return selectedTag === tag;
  };

  const filteredSkills =
    selectedTag === "All" || selectedTag === null
      ? skills
      : skills.filter((skill) => skill.tag === selectedTag);

  return (
    <div className="w-full flex justify-center flex-col items-center">
      <div className="w-full flex justify-center mb-10">
        <div className="w-[60%] flex justify-between items-baseline">
          <div>
            <Heading fLetter="S" rest="kills" />
          </div>

          <motion.div
            className="text-color text-lg font-medium mr-5"
            key={filteredSkills.length}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            Total skills:{" "}
            <span className="text-[var(--secondary)] font-bold">
              {filteredSkills.length}
            </span>
          </motion.div>
        </div>
      </div>

      <div
        key="filters"
        className="fixed left-8 top-[50vh] transform -translate-y-1/2 z-50 max-w-45 transition-all duration-300 ease-in-out"
      >
        <Filters
          filters={tags}
          onClick={handleTagClick}
          isSelected={isTagSelected}
        />
      </div>

      <div className="pb-10 flex flex-col items-center gap-15">
        <div className="w-full flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTag}
              className="flex flex-wrap justify-center gap-y-20 w-full max-w-[calc(4*280px+3*2rem)] lg:max-w-[calc(4*280px+3*2rem)] md:max-w-[calc(3*280px+2*2rem)] sm:max-w-[calc(2*280px+1*2rem)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="w-70 flex-shrink-0"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                    ease: "easeOut",
                  }}
                >
                  <Skill
                    name={skill.name}
                    percentage={skill.percentage}
                    image={skill.image}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {selectedTag === "All" && (
          <motion.div
            className="note border-l-5 border-[var(--primary)] px-5 bg-[#FFFFFF]/10 w-[60%] rounded-r-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <p className="text-color text-md p-5">
              <span className="font-bold">Note :</span> These percentages
              reflect my current comfort and experience level with each skill. I
              continuously practice, explore new challenges, and aim to improve
              every day. Mastery is a journey, not a number. ✨
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Skills;
