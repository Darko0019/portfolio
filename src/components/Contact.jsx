import Heading from "./Heading";
import { ReactComponent as SoloIcon } from "../assets/icons/Solo.svg";
import { ReactComponent as MailIcon } from "../assets/icons/Mail.svg";
import { ReactComponent as AtIcon } from "../assets/icons/At.svg";
import { ReactComponent as SendIcon } from "../assets/icons/Send.svg";
import { ReactComponent as PhoneIcon } from "../assets/icons/Phone.svg";
import { ReactComponent as GithubIcon } from "../assets/icons/Github.svg";
import { ReactComponent as LinkedinIcon } from "../assets/icons/Linkedin.svg";

export default function Contact() {
  return (
    <div className="contact w-full flex flex-col items-center">
      <Heading fLetter="C" rest="ontact" />
      <div className="flex w-[80%] scale-90 -mt-4 justify-around">
        <div className="flex flex-col items-start gap-7">
          <div className="w-100 flex flex-col items-start gap-4">
            <h2 className="text-3xl text-[var(--secondary)] font-semibold">
              Get in touch
            </h2>

            <p className="text-[0.9em] text-color font-light leading-7">
              Whether you're here out of curiosity or purpose — feel free to
              reach out. I'm always open to meaningful opportunities and new
              challenges. If it's the right mission, I'll be ready.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5">
            <div className="flex gap-5 items-start">
              <MailIcon />
              <div className="flex flex-col gap-1">
                <span className="font-medium text-[1.1em]">Email</span>
                <span className="text-[0.8em] text-color font-light">
                  goufra.abdelmalek@gmail.com
                </span>
              </div>
            </div>
            <div className="flex gap-5 items-start">
              <PhoneIcon />
              <div className="flex flex-col gap-1">
                <span className="font-medium text-[1.1em]">
                  Phone / WhatsApp
                </span>
                <span className="text-[0.8em] text-color font-light">
                  +212 6 51-42 31 79
                </span>
              </div>
            </div>
          </div>

          <div className="social-media self-center">
            <div className="flex gap-7">
              <a
                href="https://github.com/Darko0019"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[4.5em] h-[4.5em] bg-white/5 rounded-[50%] flex items-center justify-center hover:shadow-[0_0_10px_var(--secondary)] hover:bg-white/10 hover:scale-110 transition-all duration-300 ease-in-out"
              >
                <GithubIcon className="text-[var(--secondary)] scale-200" />
              </a>
              <a
                href="https://www.linkedin.com/in/abdelmalek-goufra-9711a5329"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[4.5em] h-[4.5em] bg-white/5 rounded-[50%] flex items-center justify-center hover:shadow-[0_0_10px_var(--secondary)] hover:bg-white/10 hover:scale-110 transition-all duration-300 ease-in-out"
              >
                <LinkedinIcon className="text-[var(--secondary)] scale-200" />
              </a>
            </div>
          </div>
        </div>

        <div className="">
          <form className="w-80 flex flex-col items-center gap-5">
            <div className="w-full flex flex-col gap-2">
              <label
                htmlFor="name"
                className="flex ml-2 gap-2 items-center text-[1.1em]"
              >
                <SoloIcon className="text-[var(--primary)]" />
                <span>Name</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Full name"
                className="w-full text-sm py-1 px-4 border border-[#553E7D] rounded-[10px] transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
              />
            </div>

            <div className="w-full flex flex-col gap-2">
              <label
                htmlFor="name"
                className="flex ml-2 gap-2 items-center text-[1.1em]"
              >
                <AtIcon className="text-[var(--primary)]" />
                <span>Email</span>
              </label>
              <input
                type="email"
                name="mail"
                placeholder="Your email"
                className="w-full text-sm py-1 px-4 border border-[#553E7D] rounded-[10px] transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
              />
            </div>

            <div className="w-full flex flex-col gap-2">
              <label
                htmlFor="message"
                className="flex ml-2 gap-2 items-center text-[1.1em]"
              >
                <SendIcon className="text-[var(--primary)]" />
                <span>Message</span>
              </label>
              <textarea
                rows="4"
                name="message"
                placeholder="Your message"
                className="w-full text-sm py-1 px-4 border border-[#553E7D] rounded-[10px] transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-[var(--secondary)]/60 text-color rounded-[10px] flex items-center justify-center cursor-pointer hover:bg-[var(--secondary)] transition-all duration-300 ease-in-out"
              onClick={(e) => {
                e.preventDefault();
                alert("🚧 This contact form is just a static UI\nPlease use the other contacts to reach me out 😄");
              }}
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
