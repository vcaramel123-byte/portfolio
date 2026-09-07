"use client";

import { useRef } from 'react'; 
import { VideoText } from "@/components/ui/video-text";
import { Globe } from "@/components/ui/globe";
import { LightRays } from "@/components/ui/light-rays";
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const About = () => {

  const aboutRef = useRef(null);

  useGSAP(() => {
    const text = gsap.timeline({defaults:{ease: "power3.out"}}) 

    gsap.from(".about", {
      opacity: 0,
      y: 80,
      duration: 1,
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 100%",
      },
    });

    gsap.from(".text-left", {
      x:-80,
      opacity:0,
      duration:1.5,
      delay:0.8,
      scrollTrigger: {
        trigger:aboutRef.current,
        start:"top 80%"
      },
    });

    gsap.from(".text-right", {
      x:80,
      opacity:0,
      duration:1.5,
      delay:0.8,
        scrollTrigger: {
        trigger:aboutRef.current,
        start:"top 100%"
      },
    });
  },{ scope: aboutRef });

  return (
    <div ref={aboutRef} id="about" className="relative no-scrollbar mx-auto p-10 bg-background bg-black w-full min-h-screen overflow-x-hidden">
      <div className="about relative h-[400px] w-full overflow-hidden z-50">
      <LightRays/>
        <VideoText src="/videos/about.mp4">
          ABOUT
        </VideoText>
      </div>
       <Globe className="top-60 md:top-30" />
      <div className="pointer-events-none absolute inset-0 h-full bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
      
      <div className="container grid grid-cols-1 md:flex md:justify-between gap-10 md:mt-30 mt-50 w-full max-w-8xl text-white">
        <div className="text-left w-70 mt-3">
            <h3 className="text-2xl font-extrabold text-yellow-500 mb-2">Deskripsi Singkat</h3>
            <p>
              Saya seorang Web Developer yang berfokus membangun aplikasi web yang cepat, responsif, 
              dan mudah digunakan. Dengan latar belakang di pengembangan frontend maupun backend, 
              saya senang mengubah ide-ide kompleks menjadi solusi digital yang bersih dan efisien.
            </p>
        </div>

        <div className="text-right w-70 mt-3 md:ms-0 ms-10">
            <h3 className="text-2xl font-extrabold text-yellow-400 mb-2">Main Poin</h3>
            <p>
              Pengembang web dengan keahlian dalam merancang antarmuka pengguna (UI) modern dan arsitektur backend yang stabil. 
              Berfokus pada performa tinggi, aksesibilitas, dan pengalaman pengguna (user experience) terbaik.
            </p>
        </div>
      </div>

    </div>
  );
};

export default About;