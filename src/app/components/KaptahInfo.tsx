import {KAPTAH} from "@/app/content/kaptah";

export default function KaptahContent() {
    return (
        <><h2 className="text-xl font-semibold">{KAPTAH.title}</h2><p
            className="mt-4 text-sm leading-relaxed opacity-90">
            {KAPTAH.text}
        </p></>
    )
}
