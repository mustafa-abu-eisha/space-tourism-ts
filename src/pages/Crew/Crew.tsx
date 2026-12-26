import type { JSX } from "react";
import { NavLink, useLoaderData } from "react-router";

import type { CrewTypes } from "../../types/space";
import { getImageSrc } from "../../utils/getImageSrc";
import { toKebabCase } from "../../utils/toKebabCase";

import data from "../../data/data.json";
const crewData = data.crew;

export default function Crew(): JSX.Element {
  const crew: CrewTypes = useLoaderData();
  return (
    <>
      <title>{`${crew.name} | Space tourism`}</title>
      <section className="overflow-hidden flex-1 flex flex-col pt-28 pb-6 md:pt-34 md:pb-10 xl:pt-46 xl:pb-12 bg-(image:--mobile-crew-bg) md:bg-(image:--tablet-crew-bg) xl:bg-(image:--desktop-crew-bg) bg-cover bg-center bg-no-repeat">
        <div className="container flex-1 flex flex-col text-center lg:text-start">
          <p className="md:text-xl lg:text-[1.75rem] tracking-[2.4px] md:tracking-[3px] lg:tracking-[4px] text-white uppercase leading-[1.2] md:text-start">
            <span className="inline-block opacity-25 font-bold lg:tracking-[4.73px] mr-6">
              02
            </span>
            Meet your crew
          </p>
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 grid-rows-[auto_1fr] lg:grid-rows-none gap-8 mt-6">
            <div className="flex flex-col">
              <div className="flex-1 md:max-w-lg lg:max-w-full mx-auto flex flex-col lg:justify-center pt-10 lg:pt-0">
                <div className="flex flex-col-reverse font-heading text-white uppercase">
                  <h1 className="text-2xl md:text-[2.5rem] lg:text-[3.5rem] leading-[1.146] mt-2 md:mt-4 lg:mt-4 mb-6 lg:mb-6.5">
                    {crew.name}
                  </h1>
                  <h2 className="text-lg md:text-2xl lg:text-[2rem] leading-[1.146] opacity-50">
                    {crew.role}
                  </h2>
                </div>
                <p className="font-body min-h-41 md:min-h-29 lg:min-h-auto text-[0.9375rem] md:text-[1rem] lg:text-lg leading-[1.8] text-primary">
                  {crew.bio}
                </p>
              </div>

              <ul className="relative z-5 lg:h-15.75 flex gap-3 lg:gap-10 mt-6 lg:mt-10 leading-none justify-center lg:justify-start">
                {crewData.map(
                  (member: CrewTypes): JSX.Element => (
                    <li key={member.name}>
                      <NavLink
                        to={`/crew/${toKebabCase(member.name)}`}
                        className={({ isActive }) =>
                          `block size-2.5 lg:size-3.75 rounded-full transition-colors duration-200 ${isActive ? "bg-white" : "bg-white/17 hover:bg-white/50"} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`
                        }
                        aria-label={`View ${member.name}'s profile`}
                      ></NavLink>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div className="relative grid place-content-center md:min-h-116 lg:min-h-0">
              <img
                src={getImageSrc(crew.image)}
                alt={crew.name}
                className="absolute left-1/2 -translate-x-1/2 md:-bottom-24 lg:bottom-0 lg:top-0 mask-b-from-85% lg:mask-b-from-80% max-w-full max-h-full md:max-h-140 lg:max-h-full m-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
