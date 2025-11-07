import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navLinks } from "../../constants";
import { useEffect, useRef, useState } from "react";
import { setNavbarHeight } from "../store/navbar-height.store";

gsap.registerPlugin(ScrollTrigger);

const NavBar = () => {
  const [activeLink, setActiveLink] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const updateHeight = () => {
      if (ref.current) {
        const h = ref.current.offsetHeight;
        setNavbarHeight(h);
        document.documentElement.style.setProperty("--navbar-height", `${h}px`);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(ref.current);

    // also handle window resizes (in case navbar changes indirectly)
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  useGSAP(() => {
    gsap.fromTo(
      "#title",
      {
        opacity: 0,
        yPercent: -100,
      },
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.5,
        ease: "power1.out",
      },
    );
    gsap.fromTo(
      ".links",
      {
        opacity: 0,
        yPercent: -100,
      },
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.2,
        stagger: 0.1,
        ease: "expo.out",
      },
    );

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "500",
        scrub: 1,
        onUpdate: () => {
          if (ref.current) {
            const h = ref.current.offsetHeight;
            setNavbarHeight(h);
            document.documentElement.style.setProperty(
              "--navbar-height",
              `${h}px`,
            );
          }
        },
      },
    });

    scrollTl.to("nav > div", {
      backgroundColor: "rgba(11, 11, 11, 0.6)",
      backdropFilter: "blur(10px)",
      ease: "power1.in",
    });
  }, []);

  return (
    <nav ref={ref} className="fixed z-50 flex w-full justify-center max-sm:p-0">
      <div className="flex w-full flex-wrap items-center justify-between gap-5 pt-8 pr-16 pb-8 pl-16 max-md:justify-around max-md:pt-3 max-md:pr-6 max-md:pb-3 max-md:pl-6 max-sm:rounded-none">
        <a
          id="title"
          href="#main"
          className="font-monoton bg-linear-to-t from-[#333333] via-[#eeeeee] to-white bg-clip-text text-5xl text-transparent"
          onClick={() => setActiveLink("")}
        >
          Portfolio
        </a>

        <div className="flex justify-around gap-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              onClick={() => setActiveLink(link.name)}
              className={`links transition-colors duration-150 hover:text-white ${
                activeLink === link.name ? "text-white" : "text-white/50"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
