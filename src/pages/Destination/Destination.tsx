import type { JSX } from "react";
import { NavLink, useLoaderData } from "react-router";

import type { DestinationTypes } from "../../types/space";
import { getImageSrc } from "../../utils/getImageSrc";

import data from "../../data/data.json";
const destinations = data.destinations;

export default function Destination(): JSX.Element {
  const destination: DestinationTypes = useLoaderData();
  return (
    <>
      <title>{`${destination.name} | Space tourism`}</title>
      <section className="flex-1 flex flex-col pt-28 pb-6 md:pt-34 md:pb-10 xl:pt-46 xl:pb-12 bg-(image:--mobile-destination-bg) md:bg-(image:--tablet-destination-bg) xl:bg-(image:--desktop-destination-bg) bg-cover bg-center bg-no-repeat">
        <div className="container flex-1 flex flex-col text-center lg:text-start">
          <p className="md:text-xl lg:text-[1.75rem] tracking-[2.4px] md:tracking-[3px] lg:tracking-[4px] text-white uppercase leading-[1.2] md:text-start">
            <span className="inline-block opacity-25 font-bold lg:tracking-[4.73px] mr-6">
              01
            </span>
            Pick your destination
          </p>
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 grid-rows-[1fr_auto] md:grid-rows-2 lg:grid-rows-none gap-8 mt-6">
            <div className="grid place-content-center">
              <img
                src={getImageSrc(destination.image)}
                alt={destination.name}
                className="max-w-37.5 md:max-w-75 lg:max-w-full"
              />
            </div>
            <div className="grid place-content-center">
              <div className="max-w-full md:max-w-128.5 lg:max-w-111.25">
                <ul className="flex gap-8 leading-none justify-center lg:justify-start">
                  {destinations.map(
                    (dest: DestinationTypes): JSX.Element => (
                      <li key={dest.name}>
                        <NavLink
                          to={`/destination/${dest.name.toLowerCase()}`}
                          className={({ isActive }) =>
                            `relative block h-8 rounded-xs text-sm md:text-[1rem] leading-[1.2] tracking-[2px] uppercase text-primary transition-colors duration-200 before:content-[''] before:absolute before:w-full before:h-0.75 before:left-0 before:bottom-0 before:transition-colors before:duration-200 ${isActive ? "text-white before:bg-white" : "before:bg-transparent hover:text-white hover:before:bg-white/50"} focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-white`
                          }
                        >
                          {dest.name}
                        </NavLink>
                      </li>
                    ),
                  )}
                </ul>
                <h1 className="font-heading text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[1.146] text-white uppercase mt-6 lg:mt-10 mb-4">
                  {destination.name}
                </h1>
                <p className="font-body text-[0.9375rem] md:text-[1rem] lg:text-lg leading-[1.8] text-primary">
                  {destination.description}
                </p>
                <hr className="border-white/25 my-6 lg:my-10" />
                <div className="flex gap-6 flex-col md:flex-row justify-center md:justify-start">
                  <div className="flex-1">
                    <p className="text-sm leading-[1.2] tracking-[2px] text-primary uppercase">
                      Avg. distance
                    </p>
                    <p className="font-heading text-[1.75rem] leading-[1.146] text-white uppercase mt-3">
                      {destination.distance}
                    </p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm leading-[1.2] tracking-[2px] text-primary uppercase">
                      Est. travel time
                    </p>
                    <p className="font-heading text-[1.75rem] leading-[1.146] text-white uppercase mt-3">
                      {destination.travel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
