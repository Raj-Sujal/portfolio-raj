import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";

const Navbar = () => {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ["about", "skills", "projects", "contact"];

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  const goTo = (section) => {
    setMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      ref={navRef}
      className="fixed left-1/2 top-4 z-50 flex w-[calc(100%-24px)] max-w-6xl -translate-x-1/2 items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/70 px-4 py-3 backdrop-blur-xl"
    >
      <button
        onClick={() => goTo("home")}
        className="cursor-pointer text-xl font-bold tracking-tight"
      >
        Raj<span className="text-lime-300">.</span>
      </button>

      <nav className="hidden items-center gap-1 md:flex">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => goTo(item)}
            className="cursor-pointer rounded-lg px-3 py-2 capitalize text-zinc-400 transition hover:text-white"
          >
            {item}
          </button>
        ))}
      </nav>

      <button
        className="cursor-pointer md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {menuOpen && (
        <nav className="absolute right-0 top-16 flex w-48 flex-col rounded-2xl border border-white/10 bg-zinc-950 p-2 shadow-2xl md:hidden">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => goTo(item)}
              className="cursor-pointer rounded-xl px-4 py-3 text-left capitalize text-zinc-400 hover:bg-white/5 hover:text-white"
            >
              {item}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
