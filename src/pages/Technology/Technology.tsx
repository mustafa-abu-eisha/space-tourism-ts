import type { JSX } from "react";
import { NavLink, useLoaderData } from "react-router";

import type { TechnologyTypes } from "../../types/space";
import { getImageSrc } from "../../utils/getImageSrc";
import { toKebabCase } from "../../utils/toKebabCase";

import data from "../../data/data.json";
const technologies = data.technology;

export default function Technology(): JSX.Element {
  const technology: TechnologyTypes = useLoaderData();
  return (
    <>
      <title>{`${technology.name} | Space tourism`}</title>
      <section className="overflow-hidden flex-1 flex flex-col pt-28 pb-12 md:pt-34 md:pb-10 xl:pt-46 xl:pb-12 bg-(image:--mobile-technology-bg) md:bg-(image:--tablet-technology-bg) xl:bg-(image:--desktop-technology-bg) bg-cover bg-center bg-no-repeat">
        <div className="w-full lg:max-w-318.75 ml-auto flex-1 flex flex-col text-center lg:text-start px-6 md:px-10 xl:px-0">
          <p className="md:text-xl lg:text-[1.75rem] tracking-[2.4px] md:tracking-[3px] lg:tracking-[4px] text-white uppercase leading-[1.2] md:text-start">
            <span className="inline-block opacity-25 font-bold lg:tracking-[4.73px] mr-6">
              03
            </span>
            Space launch 101
          </p>
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1fr_auto] grid-rows-[1fr_auto] lg:grid-rows-none gap-8 mt-6">
            <div className="lg:order-2 grid pt-16 lg:pt-0 lg:items-center -mx-6 md:-mx-10 lg:mx-0">
              <picture className="block w-full leading-0">
                <source
                  media="(max-width: 767px)"
                  srcSet={getImageSrc(technology.images.mobile)}
                />
                <source
                  media="(min-width: 768px) and (max-width: 1023px)"
                  srcSet={getImageSrc(technology.images.tablet)}
                />
                <img
                  src={getImageSrc(technology.images.desktop)}
                  alt={technology.name}
                  className="w-full h-64.75 md:h-89.75 lg:h-auto object-cover"
                />
              </picture>
            </div>
            <div className="lg:order-1 flex flex-col xl:flex-row items-center lg:items-start xl:items-center lg:justify-center gap-10 lg:gap-16">
              <ul className="flex xl:flex-col gap-4 lg:gap-8 leading-none">
                {technologies.map(
                  (tech: TechnologyTypes, index: number): JSX.Element => (
                    <li key={tech.name}>
                      <NavLink
                        to={`/technology/${toKebabCase(tech.name)}`}
                        aria-label={`${index + 1}: ${tech.name}`}
                        className={({ isActive }) =>
                          `grid place-content-center size-10 md:size-14 lg:size-20 rounded-full font-heading text-2xl lg:text-[2rem] leading-[1.146] bg-transparent border transition-colors duration-200 ${isActive ? "bg-white text-secondary border-white" : "bg-transparent text-white border-white/25 hover:border-white"} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`
                        }
                      >
                        {index + 1}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>

              <div className="max-w-lg">
                <div className="flex flex-col-reverse font-heading text-white uppercase">
                  <h1 className="text-2xl md:text-[2.5rem] xl:text-[3.5rem] leading-[1.146] my-4 lg:mb-6.5">
                    {technology.name}
                  </h1>
                  <h2 className="text-lg md:text-2xl xl:text-[2rem] leading-[1.146] opacity-50">
                    The terminology...
                  </h2>
                </div>
                <p className="font-body text-[0.9375rem] md:text-[1rem] xl:text-lg leading-[1.8] text-primary">
                  {technology.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
