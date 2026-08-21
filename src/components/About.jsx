import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 45,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="mx-auto w-[calc(100%-28px)] max-w-6xl py-24 md:py-32"
    >
      <div className="about-reveal mb-12 flex items-end gap-5">
        <span className="text-xs tracking-[0.18em] text-lime-300">01</span>
        <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
          About me
        </h2>
      </div>

      <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2 md:gap-16">
        <h3 className="about-reveal text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          I enjoy turning simple ideas into real web applications.
        </h3>

        <div className="about-reveal space-y-5 leading-8 text-zinc-400">
          <p>
            Most of my work is around React and JavaScript. I like building
            responsive interfaces, connecting APIs and handling application
            state in a way that stays easy to understand.
          </p>

          <p>
            I prefer readable code over clever code. I keep components focused,
            use clear names and only add abstractions when they make the project
            easier to maintain.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
