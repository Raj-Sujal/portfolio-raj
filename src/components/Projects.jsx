import { useEffect, useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/projects";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
        },
        y: 50,
        opacity: 0,
        stagger: 0.14,
        duration: 0.7,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const moveCard = (event) => {
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;

    gsap.to(card, {
      rotateY: (x / box.width - 0.5) * 6,
      rotateX: (0.5 - y / box.height) * 6,
      transformPerspective: 900,
      duration: 0.25,
    });
  };

  const resetCard = (event) => {
    gsap.to(event.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.35,
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="mx-auto w-[calc(100%-28px)] max-w-6xl py-24 md:py-32"
    >
      <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-end gap-5">
          <span className="text-xs tracking-[0.18em] text-lime-300">03</span>
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Projects
          </h2>
        </div>

        <a
          href="https://github.com/Raj-Sujal?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-lime-300"
        >
          See all repositories
          <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.name}
            onMouseMove={moveCard}
            onMouseLeave={resetCard}
            className="project-card flex min-h-80 flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/80 p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-lime-300">
                0{index + 1}
              </span>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition hover:border-lime-300/50 hover:text-lime-300"
                aria-label={`Open ${project.name} on GitHub`}
              >
                <Github size={19} />
              </a>
            </div>

            <div>
              <h3 className="mb-3 text-3xl font-semibold tracking-tight">
                {project.name}
              </h3>
              <p className="max-w-lg leading-7 text-zinc-400">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
