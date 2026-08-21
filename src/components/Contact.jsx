import { useEffect, useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="mx-auto flex min-h-[80vh] w-[calc(100%-28px)] max-w-6xl flex-col items-start justify-center py-24"
    >
      <span className="contact-reveal mb-5 text-xs tracking-[0.18em] text-lime-300">
        04
      </span>

      <p className="contact-reveal rounded-full border border-white/10 px-3 py-2 text-xs tracking-[0.18em] text-lime-300">
        LET'S CONNECT
      </p>

      <h2 className="contact-reveal my-7 max-w-5xl text-5xl font-bold leading-[0.98] tracking-[-0.05em] sm:text-6xl md:text-7xl">
        Have a project idea or want to check out more of my work?
      </h2>

      <a
        href="https://github.com/Raj-Sujal"
        target="_blank"
        rel="noreferrer"
        className="contact-reveal flex items-center gap-2 rounded-full bg-lime-300 px-5 py-3.5 font-semibold text-zinc-950 transition hover:-translate-y-1"
      >
        <Github size={20} />
        GitHub profile
        <ArrowUpRight size={18} />
      </a>
    </section>
  );
};

export default Contact;
