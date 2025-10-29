import {PROFILE} from "@/app/content/profile";

export default function ProfileContent() {
    return (
        <div>
            <h1 className="text-4xl font-bold leading-tight text-balance">Hi, I’m {PROFILE.name}</h1>
            <p className="mt-3 opacity-90">{PROFILE.title}</p>
            <p className="mt-3 opacity-90">{PROFILE.summary}</p>
        </div>
    );
}
