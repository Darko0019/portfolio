import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Heading from "./Heading";
import PlanetCanvas from "./PlanetCanvas";
import { ReactComponent as LocationIcon } from "../assets/icons/Location.svg";
import { ReactComponent as CalendarIcon } from "../assets/icons/Calendar.svg";
import { ReactComponent as ArrowUpIcon } from "../assets/icons/Up.svg";
import { ReactComponent as ArrowDownIcon } from "../assets/icons/Down.svg";
import planet4 from "../assets/textures/planet4.png";
import planet5 from "../assets/textures/planet5.png";

const stops = [
  {
    name: "Baccalaureate in Physics and Chemistry",
    description:
      'I obtained my Baccalaureate in Physics and Chemistry in 2023 with the honors of "Assez bien."',
    location: "Fatima Al-Fihriya HS",
    date: "2023",
    texture: planet4,
  },
  {
    name: "Higher Diploma in Full Stack Web Development (Bac+2)",
    description:
      "Over the past two years, I've gained hands-on experience in full stack web development, focusing on real-world projects, problem-solving, and adaptability to modern technologies.",
    location: "ISTAG Sidi Moumen",
    date: "2023 - 2025",
    texture: planet5,
  }
];

export default function Education() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showPlanet, setShowPlanet] = useState(true);
  const [showText, setShowText] = useState(true);

  const currentStop = stops[currentIndex];

  const handleNavigation = async (direction) => {
    if (isAnimating) return;

    const nextIndex =
      direction === "up"
        ? (currentIndex - 1 + stops.length) % stops.length
        : (currentIndex + 1) % stops.length;

    setIsAnimating(true);

    setShowText(false);

    setTimeout(() => {
      setShowPlanet(false);
    }, 500);

    setTimeout(() => {
      setCurrentIndex(nextIndex);
      setShowPlanet(true);
    }, 1300);

    setTimeout(() => {
      setShowText(true);
      setIsAnimating(false);
    }, 2100);
  };

  return (
    <div className="w-full flex flex-col">
      <Heading fLetter="E" rest="ducation" className="mx-auto" />
      <div className="flex flex-col items-center relative">
        <div className="flex flex-col items-center ">
          <div className="flex justify-center items-start gap-20 w-[80%]">
            <div className="flex flex-col items-center justify-between gap-5">
              <div className="w-[300px] h-[300px] relative">
                <AnimatePresence mode="wait">
                  {showPlanet && (
                    <motion.div
                      key={currentIndex}
                      className="w-full h-full absolute z-10"
                      initial={{ x: "2000px" }}
                      animate={{ x: 0 }}
                      exit={{ x: "-1200px" }}
                      transition={{
                        duration: 2,
                        ease: [0.25, 0.46, 0.45, 0.94],
                        type: "tween",
                      }}
                    >
                      <PlanetCanvas
                        texture={currentStop.texture}
                        className="w-full h-full"
                        size={1.1}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                {showText && (
                  <motion.div
                    key={`location-${currentIndex}`}
                    className="place-date flex flex-col items-center text-color"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    <span className="location flex items-center gap-3 font-medium">
                      <LocationIcon className="inline-block scale-[0.7]" />
                      {currentStop.location}
                    </span>

                    <span className="date flex items-center gap-3 text-sm text-color">
                      <CalendarIcon className="inline-block scale-[0.7]" />
                      {currentStop.date}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              {showText && (
                <motion.div
                  key={`content-${currentIndex}`}
                  className="data flex flex-col items-start justify-center gap-5 mt-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                >
                  <span className="text-3xl font-semibold">
                    {currentStop.name}
                  </span>
                  <p className="text-color leading-10">
                    {currentStop.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="fixed right-8 top-1/2 transform -translate-y-1/2 flex flex-col items-center gap-6 z-50">
          <motion.button
            onClick={() => handleNavigation("up")}
            disabled={isAnimating}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={
              !isAnimating
                ? { scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }
                : {}
            }
            whileTap={!isAnimating ? { scale: 0.95 } : {}}
          >
            <div className="flex items-center justify-center">
              <ArrowUpIcon className="text-white scale-75" />
            </div>
          </motion.button>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10">
            <div className="text-sm text-white/80 font-mono">
              {currentIndex + 1} / {stops.length}
            </div>
          </div>

          <motion.button
            onClick={() => handleNavigation("down")}
            disabled={isAnimating}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={
              !isAnimating
                ? { scale: 1.1, backgroundColor: "rgba(255,255,255,0.2)" }
                : {}
            }
            whileTap={!isAnimating ? { scale: 0.95 } : {}}
          >
            <ArrowDownIcon className="text-white scale-75" />
          </motion.button>
        </div>

        {/* Debug Info*/}
        {/* {process.env.NODE_ENV === "development" && (
          <div className="fixed bottom-4 left-4 bg-black/70 text-white p-3 text-xs rounded-lg font-mono">
            <div>
              Current: {currentIndex + 1}/{stops.length}
            </div>
            <div>Animating: {isAnimating.toString()}</div>
            <div>Show Planet: {showPlanet.toString()}</div>
            <div>Show Text: {showText.toString()}</div>
          </div>
        )} */}
      </div>
    </div>
  );
}
