import ProfileContent from "@/app/components/ProfileContent";
import RelevantLinks from "@/app/components/RelevantLinks";
import { KAPTAH } from "@/app/content/kaptah";

export default function MobileIntro() {
    return (
        <section className="backdrop-blur bg-black/40 text-white rounded-2xl p-5 max-w-md w-full mx-auto">
            {/* Intro */}
            <ProfileContent />

            {/* Links */}
            <div className="mt-5">
                <RelevantLinks />
            </div>

            {/* Kaptah (collapsible to save space) */}
            <details className="mt-5 text-sm leading-relaxed">
                <summary className="cursor-pointer underline underline-offset-4">
                    {KAPTAH.title}
                </summary>
                <div className="mt-2 text-pretty">
                    {KAPTAH.text}
                </div>
            </details>
        </section>
    );
}
