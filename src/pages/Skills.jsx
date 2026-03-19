import React from "react";

const skills = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", logo: "https://cdn.svgporn.com/logos/html-5.svg" },
      { name: "CSS", logo: "https://cdn.svgporn.com/logos/css-3.svg" },
      { name: "JavaScript", logo: "https://cdn.svgporn.com/logos/javascript.svg" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "PHP", logo: "https://cdn.svgporn.com/logos/php.svg" },
      { name: "MySQL", logo: "https://cdn.svgporn.com/logos/mysql.svg" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "VS Code", logo: "https://cdn.svgporn.com/logos/visual-studio-code.svg" },
      { name: "GitHub", logo: "https://cdn.svgporn.com/logos/github-icon.svg" },
    ],
  },
  {
    title: "Server",
    items: [{ name: "XAMPP", logo: "https://cdn.svgporn.com/logos/xampp.svg" }],
  },
];

function Skills() {
  return (
    <section className="min-h-screen pt-16 pb-20 px-14 text-center bg-gradient-to-b from-[#f5ead6] to-[#f0e5d0]">
      <h2 className="text-5xl font-extrabold mb-12">Skills</h2>

      <div className="grid gap-6 w-full max-w-[1500px] mx-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white/80 p-10 text-left shadow-xl ring-1 ring-black/10 backdrop-blur min-h-[340px] transition hover:-translate-y-1 hover:shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-[#1d4ed8]">{skill.title}</h3>
            </div>

            <div className="flex overflow-x-auto gap-4 pb-2 mt-3">
              {skill.items.map((item) => (
                <div
                  key={item.name}
                  className="flex w-full flex-shrink-0 flex-col items-center justify-center gap-5 text-center"
                >
                  <div className="flex h-32 w-32 items-center justify-center rounded-2xl bg-white/80 p-5 shadow-md">
                    <img
                      src={item.logo}
                      alt={`${item.name} icon`}
                      className="h-28 w-28 rounded-xl bg-white p-2"
                    />
                  </div>
                  <span className="text-2xl font-semibold text-gray-800">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
