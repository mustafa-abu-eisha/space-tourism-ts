import type { JSX } from "react";
import { NavLink } from "react-router";
import type { NotFoundTypes } from "../../types/space";

export default function NotFound({ pageName }: NotFoundTypes): JSX.Element {
  return (
    <>
      <title>Page not found | Space tourism</title>
      <section
        className={`flex-1 flex flex-col justify-end pt-28 pb-6 md:pt-24 xl:pt-34 md:pb-32 bg-(image:--mobile-${pageName}-bg) md:bg-(image:--tablet-${pageName}-bg) xl:bg-(image:--desktop-${pageName}-bg) bg-cover bg-center bg-no-repeat`}
      >
        <div className="flex-1 container grid grid-cols-1 grid-rows-2 md:grid-rows-none gap-12 xl:items-center">
          <div className="flex flex-col justify-center text-center">
            <h1 className="font-heading text-[5rem] md:text-[9rem] leading-[1.146] text-white uppercase my-6">
              404 Error
            </h1>
            <p className="font-body text-[0.9375rem] md:text-[1rem] xl:text-lg leading-[1.8] text-primary w-full sm:w-lg sm:mx-auto xl:w-135">
              {"The page you are looking for does not exist."}
            </p>
          </div>
          <div className="grid place-content-center">
            <NavLink
              to={pageName === "home" ? "/" : `/${pageName}`}
              className="size-36 md:size-68 flex items-center justify-center rounded-full bg-white font-heading text-secondary text-lg md:text-[2rem] leading-[1.146] uppercase ring-66 md:ring-88 ring-transparent transition-colors duration-200 hover:text-secondary/50 hover:ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {pageName}
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
