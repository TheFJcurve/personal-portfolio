import ExportedImage from "next-image-export-optimizer";
import { profile } from "@/content";
import { socialIcons } from "../ui/icons";

export default function Hero() {
  return (
    <div id="top" className="grid items-center gap-8 pt-12 md:grid-cols-2">
      <div className="md:pl-10">
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="mt-3">
          <span className="inline-block rounded-2xl bg-accent-400 px-3 py-1 text-white">{profile.headline}</span>
        </p>
        <p className="mt-4">
          <a href={`mailto:${profile.email}`} className="hover:text-accent-500">
            {profile.email}
          </a>
        </p>
        <div className="space-y-4 py-7 italic">
          {profile.bio.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <ul className="flex gap-5 text-xl">
          {profile.socials.map(({ platform, href, label }) => {
            const Icon = socialIcons[platform];
            const external = platform !== "email";
            return (
              <li key={platform}>
                <a
                  href={href}
                  aria-label={label}
                  className="transition hover:text-accent-500"
                  {...(external && { target: "_blank", rel: "noopener noreferrer me" })}
                >
                  <Icon aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex justify-center">
        <ExportedImage
          src={profile.photo.src}
          alt={profile.photo.alt}
          width={profile.photo.width}
          height={profile.photo.height}
          sizes="(min-width: 768px) 500px, 90vw"
          priority
        />
      </div>
    </div>
  );
}
