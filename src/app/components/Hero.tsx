"use client"
import { useRef } from "react"
import { TypingAnimation } from '@/components/ui/typing-animation'
import './tampilan.css'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PixelImage } from '@/components/ui/pixel-image'
import  gsap  from 'gsap/gsap-core'
import { useGSAP } from '@gsap/react'

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const tl = gsap.timeline({defaults:{ease: "power3.out"}})

    tl.from(".hero-title", {
      x:-80,
      opacity:0,
      duration:1,
      delay:0.5
    })

    tl.from(".container-img", {
      x:90,
      opacity:0,
      duration:0.8
    })

    .from(".hero-description", {
      y:80,
      opacity:0,
      duration:0.8
    }, "-=0.3")
  },

{ scope: heroRef }
)
  return (
    <div className="w-full max-w-6xl" ref={heroRef} id="home">
      <div className="container flex md:flex-row flex-col space-x-5 space-y-5 md:mt-0 mt-10 w-full max-w-6xl flex items-center justify-center text-white">
        <div className="text-container w-70 md:mt-0 mt-9">
            <TypingAnimation className="hero-title text-4xl md:text-6xl font-extrabold text-yellow-600" loop>Welcome To Porfolio Web</TypingAnimation>
            <CardDescription className='hero-description md:leading-relaxed leading-normal text-sm md:text-md'>
                Crafting Scalable Web Applications & Interactive Digital Experiences.

                Halo, saya Web Developer & UI/UX Enthusiast. Saya berfokus pada pembangunan aplikasi web yang responsif, cepat, dan interaktif menggunakan teknologi modern.
            </CardDescription>
        </div>
        <div className="container-img card shadow-lg p-2 bg-white/20 rounded-lg w-85 mx-auto md:w-90 h-auto mb-20 mt-5">
        <Card className="py-3 px-3 z-30 overflow-hidden rounded-xl flex justify-center items-center h-auto">
            <PixelImage src="../../assets/ice.jpg"  customGrid={{ rows: 10, cols: 10 }} />
            <CardFooter className="text-black">
              <TypingAnimation words={[" Haii..I'am Indra..Software Enginering...", "  I'am a Web Develover & Web Designr"]} loop/>
            </CardFooter>
        </Card>
        </div>
      </div>
    </div>
  )
}

export default Hero
