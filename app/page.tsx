"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Home() {

  const heroRef = useRef<HTMLDivElement | null>(null)
  const headlineRef = useRef<HTMLHeadingElement | null>(null)
  const statsRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!headlineRef.current || !heroRef.current) return

    const ctx = gsap.context(() => {

      const tl = gsap.timeline()

      tl.from(headlineRef.current!.children, {
        opacity: 0,
        y: 60,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out"
      })
      tl.from(statsRef.current, {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.5")

      gsap.to(".main-visual", {
        y: -250,
        scale: 1.3,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      })

    }, heroRef)

    return () => ctx.revert()

  }, [])

  const headline = "WELCOME ITZFIZZ"

  return (
    <main className="bg-gradient-to-b from-black to-neutral-900 text-white">

      <section
        ref={heroRef}
        className="h-screen flex flex-col justify-center items-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none"></div>

        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl tracking-[0.5em] font-bold flex z-10"
        >
          {headline.split("").map((letter, index) => (
            <span key={index} className="inline-block">
              {letter}
            </span>
          ))}
        </h1>

        <div className="flex gap-16 mt-12 z-10">
          {["95% Satisfaction", "120K+ Users", "4.9 Rating"].map((stat, i) => (
            <div
              key={i}
              ref={(el) => {
                if (el) statsRef.current[i] = el
              }}
              className="text-center"
            >
              <h2 className="text-3xl font-semibold">
                {stat.split(" ")[0]}
              </h2>
              <p className="text-sm text-gray-400">
                {stat.split(" ").slice(1).join(" ")}
              </p>
            </div>
          ))}
        </div>

        <div className="main-visual absolute bottom-10 w-72 h-72 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-60"></div>

      </section>

      <section className="h-screen bg-neutral-950"></section>

    </main>
  )
}