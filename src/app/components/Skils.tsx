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
    name: "Rekening Bersama",
    username: "Escrow System",
    body: "Dana ditahan aman hingga pesanan selesai",
    img: "/../assets/html.svg",
  },
  {
    id:2,
    name: "Verifikasi Mitra",
    username: "KYC & Kurasi",
    body: "Penyedia jasa terverifikasi & terpercaya",
    img: "/../assets/css.svg",
  },
  {
    id:3,
    name: "Negosiasi Langsung",
    username: "Ruang Diskusi",
    body: "Koordinasi transparan antara pembeli & mitra",
    img: "/../assets/js.svg",
  },
  {
    id:4,
    name: "Lacak Transaksi",
    username: "Real-Time Status",
    body: "Pantau progres dari pembayaran hingga serah terima",
    img: "/../assets/php.svg",
  },
  {
    id:5,
    name: "Resolusi Sengketa",
    username: "Mediasi Adil",
    body: "Bantuan penengah jika terjadi kendala transaksi",
    img: "/../assets/next.svg",
  },
  {
    id:6,
    name: "Biaya Transparan",
    username: "Tanpa Biaya Tersembunyi",
    body: "Rincian komisi & biaya admin jelas di awal",
    img: "/../assets/laravel.svg"
  },
  {
    id:7,
    name: "Multi Kategori",
    username: "Jasa & Produk",
    body: "Menghubungkan beragam kebutuhan dalam satu platform",
    img: "/../assets/react.svg"
  },
  {
    id:8,
    name: "Pencairan Cepat",
    username: "Instant Payout",
    body: "Dana langsung diteruskan setelah konfirmasi selesai",
    img: "/../assets/mysql.svg"
  },
  {
    id:9,
    name: "Sistem Ulasan",
    username: "Rating Terverifikasi",
    body: "Penilaian asli dari transaksi yang benar-benar terjadi",
    img: "/../assets/wordpress.svg"
  },
  {
    id:10,
    name: "Kontrak Digital",
    username: "Kesepakatan Jelas",
    body: "Detail ruang lingkup kerja tercatat rapi",
    img: "/assets/figma.svg"
  },
  {
    id:11,
    name: "Dukungan 24/7",
    username: "Layanan Bantuan",
    body: "Tim siap membantu kelancaran setiap transaksi",
    img: "/../assets/office.svg"
  },
  {
    id:12,
    name: "Ekosistem Terpadu",
    username: "Semua Kebutuhan",
    body: "Solusi perantara untuk pembeli, penjual, & mitra",
    img: "/../assets/ice.svg"
  }
]
const firstRow = reviews.slice(0, reviews.length / 2)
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
    <div className="relative bg-black px-16 py-10 h-[650px]" id="layanan">
      <div className="skils mt-10 bg-black max-w-6xl text-white ">

          <div className="cahaya-1"></div>
          <div className="cahaya-2"></div>

            <h2 className="text-6xl md:text-8xl font-bold text-center tracking-widest">Layanan</h2>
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