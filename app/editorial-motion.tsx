"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function EditorialMotion({children}:{children:ReactNode}) {
  const scope=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const context=gsap.context(()=>{
      const mm=gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)",()=>{
        gsap.from(".editorial-hero h1",{y:45,opacity:0,duration:1.15,ease:"power3.out",clearProps:"transform,opacity"});
        gsap.utils.toArray<HTMLElement>(".hero-editorial-image > div").forEach((el,i)=>gsap.fromTo(el,{y:0},{y:i?-28:-12,ease:"none",scrollTrigger:{trigger:scope.current?.querySelector(".editorial-hero"),start:"top top",end:"bottom top",scrub:1}}));
        gsap.fromTo(".creative-route",{strokeDashoffset:1},{strokeDashoffset:0,duration:2,ease:"power2.inOut",scrollTrigger:{trigger:scope.current?.querySelector(".studio-illustration"),start:"top 85%"}});
        gsap.fromTo(".illustration-pin",{y:8,rotation:-8,transformOrigin:"center center"},{y:-8,rotation:5,ease:"none",scrollTrigger:{trigger:scope.current?.querySelector(".studio-illustration"),start:"top bottom",end:"bottom top",scrub:1}});
        gsap.utils.toArray<HTMLElement>(".editorial-project-art img").forEach(el=>gsap.fromTo(el,{scale:1.06},{scale:1,ease:"none",scrollTrigger:{trigger:el.parentElement,start:"top bottom",end:"bottom center",scrub:1}}));
        gsap.fromTo(".editorial-intro h2 > span",{opacity:.35},{opacity:1,ease:"none",scrollTrigger:{trigger:scope.current?.querySelector(".editorial-intro"),start:"top 65%",end:"bottom 65%",scrub:1}});
      });
      return ()=>mm.revert();
    },scope);
    return ()=>context.revert();
  },[]);
  return <div ref={scope}>{children}</div>;
}
