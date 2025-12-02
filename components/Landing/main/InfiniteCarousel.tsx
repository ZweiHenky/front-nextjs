
import { Marquee } from "@/components/ui/marquee";

interface InfiniteCarouselProps {
  items: number[];
}

export default function InfiniteCarousel({ items } : InfiniteCarouselProps) {



  return (
    <>
      <Marquee pauseOnHover className="[--duration:20s]">
        {items.map((item:number, index:number) => (
          <div
            key={index}
            className="carousel-item flex-shrink-0 w-28 md:w-36 h-16 md:h-20 mx-2 md:mx-3 bg-white/5 
              backdrop-blur-sm rounded-lg border border-white/10 flex items-center justify-center 
              hover:bg-white/10 hover:border-[#FF7A00]/50 transition-all duration-300 hover:scale-105 group"
          >
            <div className="text-white/40 group-hover:text-white/60 text-xs md:text-sm font-medium transition-colors">
              {item}
            </div>
          </div>
        ))}
      </Marquee>

    </>
  );
}
