import type { JSX } from "react";
import { NavLink } from "react-router";

export default function Home(): JSX.Element {
  return (
    <>
      <title>Frontend Mentor | Space tourism</title>
      <section className="flex-1 flex flex-col justify-end pt-28 pb-6 md:pt-24 xl:pt-34 md:pb-32 bg-(image:--mobile-home-bg) md:bg-(image:--tablet-home-bg) xl:bg-(image:--desktop-home-bg) bg-cover bg-center bg-no-repeat">
        <div className="flex-1 md:flex-0 container grid grid-cols-1 grid-rows-[auto_1fr] md:grid-rows-none xl:grid-cols-2 gap-12 xl:items-center">
          <div className="overflow-hidden text-center xl:text-start">
            <p className="md:text-[1.75rem] leading-[1.2] tracking-[2.4px] md:tracking-[.25rem] text-primary">
              {"So, you want to travel to"}
            </p>
            <h1 className="font-heading text-[5rem] md:text-[9rem] leading-[1.146] text-white uppercase my-6">
              Space
            </h1>
            <p className="font-body text-[0.9375rem] md:text-[1rem] xl:text-lg leading-[1.8] text-primary w-full sm:w-lg sm:mx-auto xl:w-135">
              {
                "Let’s face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we’ll give you a truly out of this world experience!"
              }
            </p>
          </div>
          <div className="grid place-content-center xl:place-content-end">
            <NavLink
              to="/destination"
              className="size-36 md:size-68 flex items-center justify-center rounded-full bg-white font-heading text-secondary text-lg md:text-[2rem] leading-[1.146] uppercase ring-66 md:ring-88 ring-transparent transition-colors duration-200 hover:text-secondary/50 hover:ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
