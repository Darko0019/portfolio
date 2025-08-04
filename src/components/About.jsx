import Heading from "./Heading";

const About = () => {
  return (
    <div className="w-full flex flex-col items-center">
        <Heading fLetter="A" rest="bout Me"/>
      <div className="flex flex-col items-start justify-center gap-4 w-[60%]">

        <p className="text-lg text-color max-w-2xl text-left mt-7">
          A Full Stack Developer from Casablanca, Morocco, who blends logic with
          design, code with creativity.
        </p>
        <p className="text-lg text-color max-w-2xl text-left">
          My focus is building clean, efficient, and elegant digital
          experiences.
        </p>
        <p>
          My journey started with curiosity, but it turned into a passion for
          crafting systems that are both powerful and elegant. Whether it's
          backend structure or frontend flow, I believe in simplicity, clarity,
          and purpose.
        </p>
        <p>
          <i className="font-medium">
            <span className="font-bold text-[var(--secondary)]">Elegance</span>{" "}
            in code is{" "}
            <span className="font-bold text-[var(--secondary)]">elegance</span>{" "}
            in thought
          </i>{" "}
          — and that's the standard I live by.
        </p>
      </div>
    </div>
  );
};

export default About;
