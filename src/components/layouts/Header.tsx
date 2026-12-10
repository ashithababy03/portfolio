function Header() {
  return (
    <>
      <div className="flex flex-row justify-between items-center">
        <h3 className="text-3xl font-bold text-mist-500">Ashitha Baby</h3>
        <nav aria-label="Main Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            <li>
              <a
                href="#about"
                className="text-base transition-colors duration-300 hover:text-mist-600 "
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#Work"
                className="text-base transition-colors duration-300 hover:text-mist-600"
              >
                Work
              </a>
            </li>
            <li>
              <a
                href="#Projects"
                className="text-base transition-colors duration-300 hover:text-mist-600"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-base transition-colors duration-300 hover:text-mist-600"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
export default Header;
