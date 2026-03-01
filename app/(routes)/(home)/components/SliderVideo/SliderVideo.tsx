import { Info, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SliderVideo() {
  return (
    <div className="relative w-full h-[80vw] md:h-[56.25vw] lg:h-[45vw] overflow-hidden bg-[#171717]">
      <video
        autoPlay
        muted
        /* loop */
        playsInline //para autoreproducir en ios
        className="brightness-50 object-cover w-full h-full"
        src="/videos/test.mp4"
      />
      <div className="flex flex-col justify-end absolute inset-0 pb-[10%] px-4 md:px-[4%] z-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl md:text-5xl lg:text-8xl font-bold drop-shadow-xl text-white">
            Darko
          </h2>
          <p className="max-w-md mt-2 text-xs md:text-base text-white drop-shadow-md line-clamp-3 md:line-clamp-none">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas
            voluptatem similique error accusantium architecto sit, qui ratione
            esse neque eos! Impedit perspiciatis veniam vero ipsum
            necessitatibus! Optio ipsa delectus tenetur adipisci laborum maxime
            nisi in sint. Perferendis, vel. Ratione, ullam.
          </p>
          <div className="flex flex-row gap-4 mt-5">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-black hover:bg-white/90"
            >
              <Play className="h-6 w-6 mr-2 fill-black" />
              Reproducir
            </Button>
            <Button
              size="lg"
              className="bg-gray-500/50 hover:bg-gray-500/40 text-white"
            >
              <Info className="h-6 w-6 mr-2" />
              Más información
            </Button>
          </div>
        </div>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[14.7vw] z-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(23, 23, 23, 0) 0%, rgba(23, 23, 23, 0.15) 15%, rgba(23, 23, 23, 0.35) 29%, rgba(23, 23, 23, 0.58) 44%, #171717 68%, #171717)",
        }}
      />
    </div>
  );
}
