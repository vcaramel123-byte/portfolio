"use client"
import { cn } from "@/lib/utils";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";
import { Lens } from "@/components/ui/lens";
import Navbar from '@/app/components/Navbar'
import Hero from '@/app/components/Hero'
import About from '@/app/components/About'
import Skils from '@/app/components/Skils'
import Projek from '@/app/components/Projek'
import Footer from '@/app/components/Footer'

export default function Home() {
  return (
    <div className="relative z-10 min-h-screen bg-background bg-black w-full">
      <Navbar />
      <Lens
                zoomFactor={2}
                lensSize={150}
                isStatic={false}
                ariaLabel="Zoom Area"
              >
                {/* backround */}
          <div className="bg-black relative flex h-[850px] w-full flex-col items-center justify-center overflow-hidden rounded-lg border">
           <HexagonPattern hexagons={[
                [1, 1],
                [4, 4],
                [2, 2],
                [3, 4],
                [5, 4],
                [8, 2],
                [6, 3],
                [8, 5],
                [10, 10],
           ]}
           className={cn(
                "mask-[radial-gradient(420px_circle_at_center,white,transparent)]",
                "inset-0 skew-y-6"
              )}
           />
              <Hero/>
          </div> 
      </Lens>
          <About  />
          <Skils  />
          {/* <Projek /> */}
          <Footer />
    </div>
  );
}
