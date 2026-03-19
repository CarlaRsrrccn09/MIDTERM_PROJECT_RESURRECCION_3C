import React, { useEffect, useState } from "react";
import certificateImage from "../../AboutMe/certificate.jpeg";
import defense2Image from "../../AboutMe/defense2.jpeg";
import defense1Image from "../../AboutMe/defense1.jpeg";
import groupImage from "../../AboutMe/group.jpeg";
import defenseImage from "../../AboutMe/defense.jpeg";
import classImage from "../../AboutMe/3C.jpeg";

const aboutImages = [
  { src: certificateImage, alt: "Certificate" },
  { src: defense2Image, alt: "Defense 2" },
  { src: defense1Image, alt: "Defense 1" },
  { src: groupImage, alt: "Group" },
  { src: defenseImage, alt: "Defense" },
  { src: classImage, alt: "3C" },
];

function AboutMe() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % aboutImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="min-h-screen pt-16 pb-20 px-8 md:px-10 lg:px-14 bg-gradient-to-b from-[#f5ead6] to-[#f0e5d0]">
      <div className="w-full max-w-7xl mx-auto">
        <h2 className="relative top-20 text-4xl md:text-5xl font-extrabold text-left mb-10">
          About Me
        </h2>

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="px-2 md:px-4">
            <p className="text-lg md:text-xl leading-relaxed text-gray-800">
              I&apos;m <strong>Carla</strong>, a <strong>3rd Year BSIT student</strong> with a
              strong interest in <strong>web development</strong>. I enjoy creating responsive,
              user-friendly websites and systems. Through academic and personal projects, I
              continue to improve my skills and explore modern web technologies.
            </p>
          </div>

          <div className="px-2 md:px-4 lg:-mt-20">
            <div
              className={`relative h-[380px] md:h-[460px] overflow-hidden rounded-[24px] cursor-pointer border-4 transition-colors ${
                isPaused ? "border-[#d8c3a5]" : "border-transparent"
              }`}
              onClick={() => setIsPaused((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setIsPaused((prev) => !prev);
                }
              }}
              aria-pressed={isPaused}
              aria-label={isPaused ? "Play About Me carousel" : "Pause About Me carousel"}
            >
              {aboutImages.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    index === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
