import { useEffect, useRef } from "react";
import { ArrowDown, Github } from "lucide-react";
import gsap from "gsap";

const Hero = () => {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const buttonsRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(badgeRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          titleRef.current,
          {
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          textRef.current,
          {
            y: 25,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.35"
        )
        .from(
          buttonsRef.current.children,
          {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.45,
          },
          "-=0.25"
        );

      gsap.to(glowRef.current, {
        x: 18,
        y: 25,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative mx-auto flex min-h-screen w-[calc(100%-28px)] max-w-6xl items-center overflow-hidden pt-28"
    >
      <div
        ref={glowRef}
        className="absolute right-[-120px] top-36 h-80 w-80 rounded-full bg-lime-300/15 blur-3xl md:right-10"
      />

      <div className="relative z-10 max-w-5xl">
        <p
          ref={badgeRef}
          className="inline-flex rounded-full border border-white/10 px-3 py-2 text-xs tracking-[0.18em] text-lime-300"
        >
          FULL STACK DEVELOPER
        </p>

        <h1
          ref={titleRef}
          className="mt-6 max-w-5xl text-5xl font-bold leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          I build web experiences that are
          <span className="text-zinc-500"> clean, responsive and interactive.</span>
        </h1>

        <p
          ref={textRef}
          className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg"
        >
          Hi, I’m Raj Sujal. I work with React, JavaScript, frontend tools and
          backend technologies to build useful web applications. I like simple
          interfaces, readable code and smooth animations.
        </p>

        <div ref={buttonsRef} className="mt-8 flex items-center gap-3">
          <button
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="cursor-pointer rounded-full bg-lime-300 px-6 py-3.5 font-semibold text-zinc-950 transition hover:-translate-y-1"
          >
            View projects
          </button>

          <a
            href="https://github.com/Raj-Sujal"
            target="_blank"
            rel="noreferrer"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-zinc-900 transition hover:-translate-y-1 hover:border-lime-300/50"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>
      </div>

      <button
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({
            behavior: "smooth",
          })
        }
        className="absolute bottom-7 left-0 flex cursor-pointer items-center gap-2 text-sm text-zinc-500"
      >
        scroll
        <ArrowDown size={15} />
      </button>
    </section>
  );
};

export default Hero;
