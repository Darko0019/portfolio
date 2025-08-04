import photo from "../assets/images/photo3.jpg";

const Hero = () => {
  return (
    <div>
      <div className="hero text-color flex flex-col items-center justify-center gap-3">
        <div className="greet-photo flex items-center justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-30">
          <div className="greeting flex flex-col justify-center gap-2 w-100 text-[1.1rem]">
            <div className="text-[1.2rem] flex flex-col">
              <span className="font-semibold">Greetings, visitor.</span>
              <span className="font-semibold">
                I am{" "}
                <span className="name font-bold text-[var(--primary)] text-2xl">
                  Abdelmalek G.
                </span>
              </span>
            </div>

            <span>
              Full Stack Developer pursuing simplicity and elegance — in code,
              and in experience.
            </span>

            <i
              id="proverb"
              className="font-extralight text-[0.85rem] self-end mt-5"
            >
              “Elegance in code is elegance in thought. ✨”
            </i>
          </div>

          <img
            src={photo}
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}
            className="photo read-only rounded-[50%] w-[300px] h-[300px] border-2 border-[var(--primary)] shadow-[#8A1FE2]/50 shadow-[0_0_30px_0] object-cover object-[25%_0%]"
          />
        </div>
        <span className="instuction">
          Start navigating using the navbar above
        </span>
      </div>
    </div>
  );
};

export default Hero;
