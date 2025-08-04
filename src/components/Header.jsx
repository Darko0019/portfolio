import { ReactComponent as TranslateIcon } from "../assets/icons/Translate.svg";
import { ReactComponent as HomeIcon } from "../assets/icons/Home.svg";

const Header = ({ currentSection, onSectionChange }) => {
  const links = ["About", "Education", "Skills", "Projects", "Contact"];

  return (
    <header
      className="bg-gradient-to-b from-[#005BD2]/30 to-[var(--primary)]/30 text-color fixed top-8 left-1/2 transform -translate-x-1/2 
				w-[65%] h-fit rounded-[50px] flex items-center justify-center py-[1.7em] border-[var(--primary)] border-2
				z-100 backdrop-blur-2xl"
    >
      <div className="absolute left-12 group">
        <HomeIcon
          className={`w-[1em] h-[1em] scale-[1.2] stroke-50 text-color cursor-pointer hover:scale-[1.6] transition-all duration-400
          ${
            currentSection === "Hero" ? "text-[var(--primary)] font-bold" : ""
          }`}
          onClick={() => onSectionChange("Hero")}
        />
        <span
          className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap
               bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100
               transition-opacity duration-300 z-50 pointer-events-none"
        >
          Home
        </span>
      </div>

      <div className="links flex gap-2 sm:gap-4 md:gap-6 lg:gap-13 scale-95">
        {links.map((link, index) => (
          <span
            key={index}
            className={`sm:text-[13px] md:text-[15px] lg:text-[17px] cursor-pointer hover:transition-all
              duration-300 ease-in-out hover:scale-[1.1]
              ${
                currentSection === link ? "text-[var(--primary)] font-bold" : ""
              }`}
            onClick={() => onSectionChange(link)}
          >
            {link}
          </span>
        ))}
      </div>

      <div className="absolute right-12 group">
        <TranslateIcon className="fill-color stroke-0 scale-[1.3] cursor-pointer hover:fill-[var(--primary)] hover:scale-[1.6] transition-all duration-400" />

        <span
          className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap
               bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100
               transition-opacity duration-300 z-50 pointer-events-none"
        >
          Translation coming soon
        </span>
      </div>
    </header>
  );
};

export default Header;
