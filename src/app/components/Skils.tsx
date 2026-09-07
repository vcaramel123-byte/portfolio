"use client"
import { Marquee } from "@/components/ui/marquee"
import { cn } from "@/lib/utils";
import './tampilan.css'
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

if (typeof  window !== "undefined"){
  gsap.registerPlugin(ScrollTrigger);
}

const reviews = [
  {
    id:1,
    name: "HTML",
    username: "HyperText Markup Language",
    body: "Kerangka Web",
    img: "/../assets/html.svg",
  },
  {
    id:2,
    name: "CSS",
    username: "Cascading Style Sheet",
    body: "Styling Web",
    img: "/../assets/css.svg",
  },
  {
    id:3,
    name: "Java Script",
    username: "Java Script",
    body: "Intraktif Web",
    img: "/../assets/js.svg",
  },
  {
    id:4,
    name: "PHP",
    username: "Zombi Internet",
    body: "Personal Home Page",
    img: "/../assets/php.svg",
  },
  {
    id:5,
    name: "Next.js",
    username: "Fremwork Js",
    body: "SEO, SSR, Modern Fremwork",
    img: "/../assets/next.svg",
  },
  {
    id:6,
    name: "Laravel",
    username: "Fremwork PHP",
    body: "Fremwork Fullstack Si Zombi",
    img: "/../assets/laravel.svg"
  },
  {
    id:7,
    name: "React",
    username: "Fremwork Js",
    body: "Fremwork Paling Populer Java Script",
    img: "/../assets/react.svg"
  },
  {
    id:8,
    name: "MYSQL",
    username: "MYSQL",
    body: "Database SQL",
    img: "/../assets/mysql.svg"
  },
  {
    id:9,
    name: "Wordpress",
    username: "Wp",
    body: "CMS Web Builder",
    img: "/../assets/wordpress.svg"
  },
  {
    id:10,
    name: "Figma",
    username: "Figma",
    body: "UI Web Builder",
    img: "/assets/figma.svg"
  },
  {
    id:11,
    name: "Ms Office",
    username: "Office",
    body: "Alat Kerja",
    img: "/../assets/office.svg"
  },
  {
    id:12,
    name: "Multitalent",
    username: "Apapun yang anda butuhkan",
    body: "Programer, Designer, Konslutan, DSB",
    img: "/../assets/ice.svg"
  }
]
const firstRow = reviews.slice(0, reviews.length / 1)
const secontRow = reviews.slice(reviews.length / 2)
const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}


const Skils = () => {
  const skilsRef = useRef(null);

  useGSAP(() =>{
    gsap.from(".skils", {
      opacity:0,
      y:80,
      duration:2,
      scrollTrigger:{
        trigger: skilsRef.current,
        start: "top 100%"
      }
    })
  })

  return (
    <div className="relative bg-black px-16 py-10 h-[650px]" id="skils">
      <div className="skils mt-10 bg-black max-w-6xl text-white ">

          <div className="cahaya-1"></div>
          <div className="cahaya-2"></div>

            <h2 className="text-6xl md:text-8xl font-bold text-center tracking-widest">Skils</h2>
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden mt-30">
                  <Marquee pauseOnHover className="[--duration:20s]">
                    {firstRow.map((review) => (
                      <ReviewCard key={review.id} {...review} />
                    ))}
                  </Marquee>
                  <Marquee reverse pauseOnHover className="[--duration:20s]">
                    {secontRow.map((review) =>  (
                      <ReviewCard key={review.id} {...review} />
                    ))}
                  </Marquee>
                  <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
                  <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
                </div>
      </div>
    </div>
  )
}

export default Skils
