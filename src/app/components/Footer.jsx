"use client"
import {useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
import { cn } from "@/lib/utils"
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern"
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal"

if(typeof window !== "undifiend"){
  gsap.registerPlugin(ScrollTrigger)
}

const Footer = () => {

  const kontakRef = useRef(null)

  useGSAP(() =>{
    gsap.from(".kontak", {
      y:80,
      duration:1,
      scrollTrigger:{
        trigger:kontakRef.current,
        start:"70%"
      }
    })
  })

  return (
    <div  id="kontak">

    <footer className="kontak relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-black p-8 md:p-20">
      <InteractiveGridPattern
        className={cn(
          "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
        )}
      />

      <div className="z-10 w-full max-w-7xl pt-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white/20 uppercase tracking-widest">
          Footer
        </h1>
      </div>

      <div className="z-10 my-auto flex w-full max-w-7xl flex-col justify-between gap-10 md:flex-row">
        <div className="flex flex-col gap-3 text-white">
          <h2 className="text-2xl font-bold text-emerald-400">Informasi Platform</h2>
          <span className="text-lg">Nama: <strong className="text-white">INTERMEDIARY HUB</strong></span>
          <span className="text-lg">Layanan: <strong className="text-white">Escrow &amp; Perantara Jasa</strong></span>
          <span className="text-lg">Operasional: <strong className="text-white">Senin - Minggu</strong></span>
          <span className="text-lg">Perlindungan: <strong className="text-white">Verifikasi Mitra &amp; Mediasi</strong></span>
        </div>

        <div className="flex flex-col gap-3 text-white">
          <h2 className="text-2xl font-bold text-emerald-400">Tautan</h2>
          <a href="#layanan" className="hover:underline text-gray-300 hover:text-white">Layanan</a>
          <a href="#cara-kerja" className="hover:underline text-gray-300 hover:text-white">Cara Kerja</a>
          <a href="#biaya" className="hover:underline text-gray-300 hover:text-white">Biaya</a>
          <a href="#keamanan" className="hover:underline text-gray-300 hover:text-white">Keamanan</a>
        </div>

      <Terminal className="text-white">
        <TypingAnimation>Pusat Bantuan</TypingAnimation>
        <AnimatedSpan>✔ Email: support@intermediaryhub.id</AnimatedSpan>
        <AnimatedSpan>✔ CS: 081-123-456-789</AnimatedSpan>
        <TypingAnimation>Transaksi Aman Bersama Kami :)</TypingAnimation>
      </Terminal>
      </div>


      <div className="z-10 w-full max-w-7xl border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Intermediary Hub. All rights reserved.
      </div>
    </footer>
    </div>
  )
}

export default Footer