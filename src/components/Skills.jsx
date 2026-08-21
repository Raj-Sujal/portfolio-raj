import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-pill", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
        },
        y: 20,
        opacity: 0,
        stagger: 0.06,
        duration: 0.45,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="mx-auto w-[calc(100%-28px)] max-w-6xl py-24 md:py-32"
    >
      <div className="mb-12 flex items-end gap-5">
        <span className="text-xs tracking-[0.18em] text-lime-300">02</span>
        <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
          Skills
        </h2>
      </div>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            className="skill-pill rounded-full border border-white/10 bg-zinc-900 px-5 py-3 text-zinc-300"
            key={skill}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
