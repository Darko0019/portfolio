import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Skill = ({ name, percentage, image }) => {
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const startTime = performance.now() + 1000;

    const animate = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = progress * (2 - progress);
      setAnimatedPercent(Math.floor(eased * percentage));

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [percentage]);

  return (
    <div className="flex flex-col items-center scale-125">
      <div className="relative w-32 h-32 rounded-full flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(var(--primary) ${
              animatedPercent * 3.6
            }deg, #2B1552 0deg)`,
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 10px), black 0)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        ></div>

        <div className="relative w-20 h-20 rounded-full flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={image}
              src={image}
              alt={name}
              className="w-10 h-10 object-contain"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          </AnimatePresence>
        </div>
      </div>

      <p className="text-color text-sm mt-2">{name}</p>
      <p className="text-gray-400 text-xs">{animatedPercent}%</p>
    </div>
  );
};

export default Skill;