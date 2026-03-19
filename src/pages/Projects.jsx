import React from "react";
import ProjectCard from "../components/ProjectCard";

function Projects() {

  const nmgImages = [
    "/NMG/nmg_home.png",
    "/NMG/nmg_about.png",
    "/NMG/nmg_location.png"
  ];

  const givinityImages = [
    "/GIVINITY/GIVINITY_home page.png",
    "/GIVINITY/GIVINITY_message.png"
  ];

  const hydroImages = [
    "/HYDROGUARD/hydroguard1.png",
    "/HYDROGUARD/hydroguard2.png"
  ];

  return (
    <section className="pt-16 pb-20 px-8 md:px-10 lg:px-14 text-center bg-[#f5eadf]">
      <div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Projects</h2>

        <div className="w-full max-w-[82rem] mx-auto space-y-14">
        <div className="max-w-[60rem] mx-auto">
          <ProjectCard
            images={hydroImages}
            title="Hydroguard"
            desc="Water Monitoring System"
          />
        </div>

        <div className="max-w-[60rem] mx-auto">
          <ProjectCard images={nmgImages} title="NMG" desc="Booking System" />
        </div>

          <div className="max-w-[30rem] mx-auto">
            <ProjectCard
              images={givinityImages}
              title="Givinity"
              desc="Donation System"
              variant="mobile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
