"use client"
import {useRef} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';
import {Card, CardContent} from "@/components/ui/card"
import './animasi.css'

if(typeof window !== "undefined"){
    gsap.registerPlugin(ScrollTrigger)
} 


const Projek = () => { 

  const projectRef = useRef(null);

 useGSAP(() => {

  gsap.from(".judul", {
    scale:2,
    duration:1,
    stagger:0.2,
    scrollTrigger:{
      trigger:projectRef.current,
      start:"top 80%"
    }
  });

    gsap.from(".cards", {
      opacity: 0,
      y: 80,
      duration: 1,
      stagger: 0.2, 
      scrollTrigger: {
        trigger: projectRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

  }, { scope: projectRef });

  const proyek = [
    {
      id:1,
      title:"Rekening Bersama (Escrow)",
      src:"/../project/kelas.gif"
    },
    {
      id:2,
      title:"Direktori Mitra Terverifikasi",
      src:"/../project/sekolah.gif"
    },
    {
      id:3,
      title:"Pelacakan Status Transaksi",
      src:"/../project/desa.gif"
    },
    {
      id:4,
      title:"Mediasi & Resolusi Sengketa",
      src:"/../project/kasir.gif"
    }
  ]
  return (
    <div className=" bg-black h-auto text-white w-full flex flex-col justify-center mx-auto" id="projek" ref={projectRef}>
      <h1 className="judul text-white text-4xl md:text-8xl font-extrabold tracking-widest text-center mb-2">Alur &amp; Fitur</h1>
      <div className="projek container md:mx-auto grid grid-cols-1 text-white md:grid-cols-2 gap-10 justify-center mt-3 items-center w-full p-3 ms-0 md:ms-15">
      {proyek.map((content)=>(
     <div className="cards h-[350px] md:h-[450px] w-110 text-white ms-0 md:ms-5" key={content.id}>
      <Card className="z-30 overflow-hidden px-3 py-2 flex flex-cols justify-center">
        <h1 className="text-black text-center text-2xl font-bold">{content.title}</h1>
       <img src={content.src} alt={content.title} className="w-fixtcontent" />
      </Card>
     </div>
      ))}
     
      </div>
    </div>
  )
}

export default Projek