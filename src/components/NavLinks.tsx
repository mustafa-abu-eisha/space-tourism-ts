import type { JSX } from "react";
import { NavLink } from "react-router";
import type { NavLinksTypes } from "../types/space";

const links = ["home", "destination", "crew", "technology"];

export default function NavLinks({
  isOpen,
  handleCloseMenu,
}: NavLinksTypes): JSX.Element {
  const handleLinkClick = (): void => {
    if (isOpen && handleCloseMenu) {
      handleCloseMenu();
    }
  };
  return (
    <ul className="flex flex-col md:flex-row justify-center gap-8 md:gap-12 h-full mt-11.25 md:mt-0 leading-none">
      {links.map(
        (link: string, index: number): JSX.Element => (
          <li key={link} className="md:h-full leading-none">
            <NavLink
              to={index === 0 ? "/" : `/${link}`}
              className={({ isActive }) =>
                `relative md:h-full flex items-center gap-3 text-white rounded-xs leading-4.75 uppercase transition-colors duration-200 after:content-[''] after:absolute after:top-0 md:after:top-auto after:right-0 md:after:right-auto md:after:-bottom-px md:after:left-0 after:w-0.75 md:after:w-full after:h-full md:after:h-0.75 after:transition-colors after:duration-200 ${
                  isActive
                    ? "after:bg-white"
                    : "after:bg-transparent hover:after:bg-white/50"
                } focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-white`
              }
              onClick={handleLinkClick}
            >
              <span className="tracking-[2.7px] font-bold block md:hidden lg:block">
                {index < 10 ? `0${index}` : index}
              </span>
              <span className="block tracking-[2px] font-normal">{link}</span>
            </NavLink>
          </li>
        ),
      )}
    </ul>
  );
}
