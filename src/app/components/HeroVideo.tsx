import {VIDEO} from "@/app/content/video";

export default function HeroVideo() {
    return (
        <video
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[100svh] md:h-[100dvh] w-auto
            max-w-none object-contain pointer-events-none will-change-transform motion-safe:animate-zoom-out-slow"
            aria-hidden={true}
            tabIndex={-1}
            preload="metadata"
            src={VIDEO.src}
            poster={VIDEO.poster}
            autoPlay
            muted
            loop
            playsInline
        />
    )
}
