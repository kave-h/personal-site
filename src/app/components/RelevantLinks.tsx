import {LINKS} from "@/app/content/links";
import {SiGithub, SiLinkedin} from "react-icons/si";
import RequestCvLink from "@/app/components/RequestCvLink";

export default function RelevantLinks() {
    return (
        <><span className="font-semibold text-lg opacity-90">{LINKS.title}:</span>
            <div className="mt-5 flex items-center gap-4">
                <a href={LINKS.linkedin} target="_blank" aria-label="LinkedIn"
                   className="hover:text-blue-400 transition-transform hover:scale-105"><SiLinkedin size={30}/></a>
                <a href={LINKS.github} target="_blank" aria-label="GitHub"
                   className="hover:text-gray-300 transition-transform hover:scale-105"><SiGithub size={30}/></a>
                <a href={LINKS.githubAlt} target="_blank" aria-label="GitHub"
                   className="hover:text-gray-300 transition-transform hover:scale-105"><SiGithub size={30}/></a>
                <RequestCvLink/>
            </div>
        </>
    )
}
