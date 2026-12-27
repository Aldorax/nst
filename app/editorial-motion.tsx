"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function EditorialMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Measure each stationary frame rather than its moving contents.
      const scroll = (
        selector: string,
        start = "top bottom",
        end = "bottom top",
      ) => ({
        trigger: root.querySelector(selector),
        start,
        end,
        scrub: 0.45,
      });

      gsap.to(".kinetic-images", {
        yPercent: 12,
        scale: 1.06,
        ease: "none",
        scrollTrigger: scroll(".kinetic-hero", "top top"),
      });

      for (const frame of [".story-image", ".proof-image"]) {
        gsap.fromTo(
          frame + " img",
          { yPercent: -5, scale: 1.13 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: scroll(frame),
          },
        );
      }
      gsap.fromTo(
        ".story-image",
        { clipPath: "inset(7% 8% 7% 8% round 35%)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0%)",
          ease: "power1.out",
          scrollTrigger: scroll(".story-figure", "top 93%", "center 56%"),
        },
      );
      gsap.fromTo(
        ".orbit-sketch",
        { rotation: -45 },
        {
          rotation: 100,
          ease: "none",
          scrollTrigger: scroll(".story-figure"),
        },
      );
      gsap.fromTo(
        ".orbit-sketch ellipse",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          stagger: 0.017,
          ease: "none",
          scrollTrigger: scroll(".story-figure", "top 84%", "center 45%"),
        },
      );

      gsap.utils
        .toArray<HTMLImageElement>(".editorial-project-art img")
        .forEach((art) => {
          gsap.fromTo(
            art,
            { scale: 1.08 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: art.parentElement,
                start: "top bottom",
                end: "center center",
                scrub: 0.4,
              },
            },
          );
        });

      gsap.fromTo(
        ".editorial-lab",
        {
          clipPath: "inset(0% 4% round 32px)",
          backgroundColor: "#263b38",
        },
        {
          clipPath: "inset(0% 0% round 0px)",
          backgroundColor: "#11120f",
          ease: "power1.out",
          scrollTrigger: scroll(".editorial-lab", "top bottom", "top 30%"),
        },
      );

      gsap
        .timeline({
          defaults: { ease: "power1.out" },
          scrollTrigger: scroll(
            ".holiday-grid .studio-illustration",
            "top 95%",
            "center 44%",
          ),
        })
        .fromTo(
          ".creative-route",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1 },
          0,
        )
        .from(
          ".illustration-message",
          {
            x: -16,
            y: 35,
            rotation: -22,
            transformOrigin: "center",
            duration: 0.7,
          },
          0,
        )
        .from(
          ".illustration-pin",
          {
            y: -38,
            rotation: 12,
            transformOrigin: "center bottom",
            duration: 0.55,
          },
          0.45,
        );

      gsap.fromTo(
        ".proof-pencil path",
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: scroll(".proof-image", "top 78%", "center 46%"),
        },
      );

      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      observer.observe(root);
      return () => observer.disconnect();
    });
    return () => media.revert();
  }, []);
  return <div ref={scope}>{children}</div>;
}
