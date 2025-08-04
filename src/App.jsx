import "./App.css";
import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Stars from "./components/Stars";

const sectionOrder = {
  Hero: -1,
  About: 0,
  Skills: 1,
  Education: 2,
  Projects: 3,
  Contact: 4,
};

const getVariants = (direction = "left") => {
  let x = 0,
    y = 0;

  if (direction === "left") x = 100;
  else if (direction === "right") x = -100;

  return {
    hidden: { opacity: 0, x, y },
    visible: (delay = 0) => ({
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        delay,
      },
    }),
    exit: {
      opacity: 0,
      x: x,
      y: y,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };
};

const initialHeroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 15,
      delay: 3,
    },
  },
};

function App() {
  const [currentSection, setCurrentSection] = useState("Hero");
  const [isLoaded, setIsLoaded] = useState(false);
  const [direction, setDirection] = useState("up");
  const [firstLoad, setFirstLoad] = useState(true);

  const handleSectionChange = (nextSection) => {
    if (nextSection === currentSection) return;

    const currentIndex = sectionOrder[currentSection];
    const nextIndex = sectionOrder[nextSection];

    if (firstLoad) {
      setDirection("up");
    } else {
      setDirection(nextIndex > currentIndex ? "left" : "right");
    }

    setCurrentSection(nextSection);
  };

  const fadeIn = (delay = 0, direction = "up", distance = 20) => {
    let x = 0;
    let y = 0;

    switch (direction) {
      case "up":
        y = distance;
        break;
      case "down":
        y = -distance;
        break;
      case "left":
        x = distance;
        break;
      case "right":
        x = -distance;
        break;
      default:
        x = 0;
        y = 0;
    }

    return {
      hidden: { opacity: 0, x, y },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          type: "spring",
          stiffness: 50,
          damping: 15,
          delay,
        },
      },
    };
  };

  useEffect(() => {
    if (currentSection === "Hero" || currentSection === "About" || currentSection === "Education") {
      document.documentElement.classList.add("no-scroll");
    } else {
      document.documentElement.classList.remove("no-scroll");
    }
  }, [currentSection]);

  useEffect(() => {
    const timeout = setTimeout(() => setFirstLoad(false), 1);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const handleLoad = () => setIsLoaded(true);

    if (document.readyState === "complete") {
      setIsLoaded(true);
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  const sections = {
    Hero: <Hero />,
    About: <About />,
    Education: <Education />,
    Skills: <Skills />,
    Projects: <Projects />,
    Contact: <Contact />,
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 bg-gradient-to-b from-[#0D0B0F] to-[#1f093d] z-[-100]"
        variants={fadeIn(0, "none")}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      />

      <motion.div
        variants={fadeIn(1, "down", 20)}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      >
        <Canvas
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: -1,
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
          }}
          camera={{ position: [0, 0, 1] }}
          gl={{ alpha: true }}
        >
          <Stars />
        </Canvas>
      </motion.div>

      <div className="flex flex-col min-h-screen">
        <motion.div
          variants={fadeIn(2, "down", 20)}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
          className="z-10"
        >
          <Header
            currentSection={currentSection}
            onSectionChange={handleSectionChange}
          />
        </motion.div>

        <div className={`flex-1 flex justify-center items-start pt-40`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              className="w-full flex justify-center"
              variants={
                currentSection === "Hero" && firstLoad
                  ? initialHeroVariants
                  : getVariants(direction)
              }
              custom={firstLoad ? 0 : 1}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {sections[currentSection]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

export default App;
