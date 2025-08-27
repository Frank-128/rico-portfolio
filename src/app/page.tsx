import WebsiteLinkCard from "@/components/WebsiteLinkCard";
import { websiteLinks } from "@/constants/links";
import Link from "next/link";

const HomePage = () => {
  return (
    <>
      <div className="flex w-full flex-col items-center justify-center min-h-screen text-center py-8 ">
        <div className="mb-8">
          <h1 className="text-6xl font-bold mb-4">
            <span className="text-white">An amazing</span>
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Fullstack Developer
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-md mx-auto mb-8">
            Hi 👋 My name is Rico and I am a full-stack developer, specialized
            in Nextjs, Angular, EXpress, Django and Laravel.
          </p>
          <Link href={"contact-me"} className="bg-gradient-to-r from-orange-400 to-pink-400 cursor-pointer text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
            Contact Me
          </Link>
        </div>

          <div>

          <p className="text-gray-300 text-lg max-w-md mx-auto mb-8">
            Here are some of my works.
          </p>
          </div>
        {/* Placeholder for portfolio items */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full mt-16">
          {websiteLinks.map(({ title, desc,url, image, tech }, i) => (
            <WebsiteLinkCard
              key={i}
              title={title}
              desc={desc}
              url={url}
              image={image}
              tech={tech}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
