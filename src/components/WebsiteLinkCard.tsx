import Image from "next/image";
import Link from "next/link";
import React from "react";

interface WebsiteLinkCardProps {
  title: string;
  desc: string;
  url: string;
  image: string;
  tech: string[];
}

function WebsiteLinkCard({ title, desc,url, image, tech }: WebsiteLinkCardProps) {
  type Tech = "next" | "django" | "git" | "js" | "react" | "ts" | "tw";

const techImages = {
  next: "/tech/next.png",
  django: "/tech/django.png",
  git: "/tech/git.png",
  js: "/tech/js.png",
  react: "/tech/react.png",
  ts: "/tech/ts.png",
  tw: "/tech/tw.png",
 } as const;

  return (
    <div className="rounded-lg p-4 bg-slate-800/25">
      <Image
        width={200}
        height={200}
        src={image}
        className="object-cover w-full"
        alt="title"
      />
      <div className="border-b-[1px] border-gray-700 flex flex-col items-start py-2 my-2">
        <h2 className="text-xs text-gray-400">{desc}</h2>
        <Link href={url} className="font-bold text-2xl text-gray-100">{title}</Link>
      </div>
      <div className="flex gap-2">
        {tech.map((item, i) => (
          <Image
            alt={item}
            width={100}
            height={100}
            className="text-xs  p-2 rounded h-10 w-10 object-contain"
            key={i}
            src={techImages[item as Tech]}
          />
        ))}
      </div>
    </div>
  );
}

export default WebsiteLinkCard;
