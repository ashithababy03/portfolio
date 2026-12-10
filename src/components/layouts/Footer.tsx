import { FaGithub, FaLinkedin } from "react-icons/fa";
import ThemeSwitch from "../ThemeSwitch";

function Footer() {
  return (
    <>
      <hr style={{ border: "none", borderTop: "1px solid #d3d3d3" }} />
      <div className="flex items-center justify-end gap-4 px-2 py-5">
        <a
          href="https://github.com/ashithababy03"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile(opens in a new tab)"
          className="text-gray-500 "
        >
          <FaGithub size={24} />
        </a>
        <a
          href="https://www.linkedin.com/in/ashitha-baby-54ba20168/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile(opens in a new tab)"
          className="text-gray-500 "
        >
          <FaLinkedin size={24} />
        </a>
        <div className="h-6 w-px bg-taupe-300"></div>
        <ThemeSwitch />
      </div>
    </>
  );
}
export default Footer;
