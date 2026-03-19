import React, { useEffect, useState } from "react";

function ProjectCard({ images, title, desc, variant = "default", className = "" }) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images, isPaused]);

  const isMobile = variant === "mobile";

  return (
    <div
      className={`w-full bg-[#f7f1e8] rounded-3xl p-5 md:p-6 shadow-lg ${
        isMobile ? "md:max-w-[430px] md:mx-auto" : ""
      } ${className}`}
    >
      <div
        className={`w-full rounded-2xl mb-5 overflow-hidden bg-white flex items-center justify-center border-4 transition-colors cursor-pointer ${
          isMobile ? "h-[58vh] md:h-[64vh]" : "h-[52vh] md:h-[58vh]"
        } ${isPaused ? "border-[#d8c3a5]" : "border-transparent"}`}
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
        aria-label={isPaused ? `Play ${title} slideshow` : `Pause ${title} slideshow`}
      >
        <img
          src={images[index]}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>
      <h4 className="text-xl md:text-2xl font-bold">{title}</h4>
      <p className="text-sm md:text-base text-gray-500 mt-2">{desc}</p>
    </div>
  );
}

export default ProjectCard;
