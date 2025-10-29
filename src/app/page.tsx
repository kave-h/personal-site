import HeroVideo from "@/app/components/HeroVideo";
import KaptahInfo from "@/app/components/KaptahInfo";
import RelevantLinks from "@/app/components/RelevantLinks";
import ProfileContent from "@/app/components/ProfileContent";
import MobileIntro from "@/app/components/MobileIntro";

export default function Home() {
    return (
        <main
            className="relative isolate min-h-screen bg-black text-white overflow-hidden antialiased
            selection:bg-white/10 selection:text-white">
            <HeroVideo/>

            {/*Mobile layout (md and below)*/}
            <div
                className="relative z-10 md:hidden min-h-[100svh] flex items-end p-4 pt-10"
                style={{paddingBottom: "env(safe-area-inset-bottom)"}}
            >
                <MobileIntro/>
            </div>

            {/* Desktop layout (md+) */}
            <aside
                className="hidden md:block absolute left-6 lg:left-10 top-1/3 -translate-y-1/2 z-10 md:w-[28rem]
                rounded-xl p-6 backdrop-blur-sm bg-black/35 shadow-md shadow-black/40"
                aria-label="Intro panel"
            >
                <ProfileContent/>
            </aside>

            {/* Bottom-left relevant links (desktop only) */}
            <div
                aria-label="Relevant links"
                className="hidden md:block absolute left-6 lg:left-10 bottom-16 lg:bottom-10 z-10 rounded-xl px-4 py-3
                text-sm backdrop-blur-sm bg-black/35 shadow-md"
            >
                <RelevantLinks/>
            </div>

            <aside
                aria-label="Kaptah section"
                className="hidden md:block absolute right-6 lg:right-10 bottom-10 z-10 md:w-[28rem] rounded-xl p-6
                text-sm leading-relaxed text-pretty hyphens-auto backdrop-blur-sm bg-black/35 shadow-md shadow-black/40"
            >
                <KaptahInfo/>
            </aside>
        </main>
    );
}

