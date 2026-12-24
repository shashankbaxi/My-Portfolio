
import { useEffect, useState } from "react";

const sections = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
];

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Scroll listener to update active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      let currentSection = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const top = section.offsetTop - 100;
        const bottom = top + section.offsetHeight;

        if (scrollY >= top && scrollY < bottom) {
          currentSection = id;
        }
      });

      // Force contact active at bottom
      if (scrollY + windowHeight >= docHeight - 5) {
        currentSection = "contact";
      }

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler
  const handleClick = (sec) => {
    const element = document.getElementById(sec);
    if (!element) return;

    const navHeight = 80;
    const topPos = Math.max(element.offsetTop - navHeight, 0);

    window.scrollTo({
      top: topPos,
      behavior: "smooth",
    });

    setActive(sec);
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-[#100018]/90 border-b border-[#380047]/60 backdrop-blur-xl z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <span className="text-white font-bold text-lg">
          Shashank <span className="text-[#00EFA5]">Baxi</span>
        </span>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-[#C9B8D8]">
          {sections.map((sec) => (
            <li key={sec}>
              <span
                onClick={() => handleClick(sec)}
                className={`cursor-pointer transition-colors duration-300 ${
                  active === sec
                    ? "text-[#00EFA5] font-medium"
                    : "hover:text-[#C000E8]"
                }`}
              >
                {sec.charAt(0).toUpperCase() + sec.slice(1)}
              </span>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#00EFA5] text-2xl focus:outline-none"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden absolute top-full left-0 w-full bg-[#100018] border-t border-[#380047] animate-[slideDown_0.3s_ease-out]">
          {sections.map((sec) => (
            <li key={sec} className="border-b border-[#380047]/60">
              <span
                onClick={() => handleClick(sec)}
                className={`block px-6 py-4 cursor-pointer transition-colors ${
                  active === sec
                    ? "text-[#00EFA5] bg-[#190023]"
                    : "text-[#C9B8D8] hover:text-[#C000E8] hover:bg-[#190023]"
                }`}
              >
                {sec.toUpperCase()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
