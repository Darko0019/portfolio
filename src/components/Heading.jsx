const Heading = ({ fLetter, rest }) => {
  return (
    <div className="w-full flex justify-center mb-10">
      <div className="w-[60%]">
        <h1 className="relative flex font-bold text-4xl leading-none ml-5">
          <div className="flex items-baseline">
            <span className="text-5xl text-[var(--secondary)] relative">
              {fLetter}
              <span className="absolute left-0 bottom-[-10px] w-[40px] h-[5px] bg-[var(--secondary)]"></span>
            </span>

            <span className="relative text-color text-[1.7rem] font-semibold after:content-[''] after:absolute after:inset-0 after:w-[110%] after:h-[130%] after:bg-gradient-to-r after:from-[var(--secondary)] after:to-transparent after:z-[-1] after:translate-y-[-10%] after:translate-x-[4%] px-1">
              {rest}
            </span>
          </div>
        </h1>
      </div>
    </div>
  );
};

export default Heading;