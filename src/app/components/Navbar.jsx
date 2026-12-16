'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import { HyperText } from '@/components/ui/hyper-text'

const Navbar = () => {
  const [open, setOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20){
                setIsScrolled(true)
            }else{
                setIsScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll)
    }, []);
  return (
    <div>
    <header className="fixed top-0 left-0 right-0 z-80 flex justify-center pt-0 trnsition-all duration-300 items-center" >
      <nav className={`flex h-[100px] md:h-auto items-center justify-center rounded-xl border-white/10 bg-black/60 backdrop-blur-md shadow-lg transition-all duration-500 ease-in-out ${
        isScrolled
         ? 'w-[30%] md:w-[80%] fixed left-0 md:relative top-4 rounded-2xl py-5 px-8 bg-black md:bg-white/10 bg-black border-none mt-4'
         : 'w-[100%] md:w-full top-0 rounded-none py-5 px-10' }`}
      >
        <ul className="hidden md:flex flex gap-10 text-white">
            <li className="group relative inline-block text-lg font-medium px-2 py-1"><a href="#layanan"> <HyperText>Layanan</HyperText>
              <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>
            <li className="group relative inline-block text-lg font-medium px-2 py-1"><a href="#cara-kerja"> <HyperText>Cara Kerja</HyperText> 
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>
            <li className="group relative inline-block text-lg font-medium px-2 py-1"><a href="#biaya"> <HyperText>Biaya</HyperText> 
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a></li>
            <li className="group relative inline-block text-lg font-medium px-2 py-1"><a href="#keamanan"> <HyperText>Keamanan</HyperText>
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>

            <li className="group relative inline-block text-lg font-medium px-2 py-1"><a href="#jadi-mitra"> <HyperText>Jadi Mitra</HyperText>
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>
        </ul>
        <div className="hamburger flex md:hidden fixed left-5">
            <button
            onClick={() => setOpen(!open)}
            className="text-white hover:text-blue-400 transition-color focus:outline-none z-50"
            arial-label="Togle Menu"
            >
               <svg
              className="w-15 h-15 cursor-pointer"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24" 
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={
                  open
                    ? "M6 14L14 6M6 6l13 13" 
                    : "M4 6h18M4 10h13M4 15h5" 
                }
              />
            </svg>
            </button>
        </div>
      </nav>
      <div className="icon w-20 h-15 mt-4 rounded-xl me-2 absolute right-0 md:top-5 top-0">
        <img src="../assets/ti.svg" alt="logo" />
      </div>
      <div className={`fixed ${open ? "h-screen text-white bg-black/90 opacity-100 absolute top-25 lef-0" : "max-h-0 opacity-0 pointer-events-none"} md:hidden w-full bg-black/90 rounded-2xl overflow-hidden shadow-md transition-all duration-500 ease-in-out`}>
              <ul className="flex flex-col gap-6 mt-10">

              <li className="group relative inline-block text-5xl font-bold px-2 py-1"><a href="#layanan" onClick={() => setOpen(false)}><HyperText>Layanan</HyperText>
              <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>
            <li className="group relative inline-block text-5xl font-bold px-2 py-1"><a href="#cara-kerja" onClick={() => setOpen(false)}><HyperText>Cara Kerja</HyperText> 
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>
            <li className="group relative inline-block text-5xl font-bold px-2 py-1"><a href="#biaya" onClick={() => setOpen(false)}><HyperText>Biaya</HyperText> 
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a></li>
            <li className="group relative inline-block text-5xl font-bold px-2 py-1"><a href="#keamanan" onClick={() => setOpen(false)}><HyperText>Keamanan</HyperText>
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>

            <li className="group relative inline-block text-5xl font-bold px-2 py-1"><a href="#jadi-mitra" onClick={() => setOpen(false)}><HyperText>Jadi Mitra</HyperText>
               <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:left-0
              transition-all duration-300">
              </span>

              <span className="absolute bottom-0 right-1/2 w-0 h-[2px] bg-white group-hover:w-1/2 group-hover:right-0
              transition-all duration-300">
              </span>
              </a>
              </li>
              </ul>
      </div>
    </header>
    </div>
  )
}

export default Navbar