import { useEffect, useRef, useState, type JSX } from "react";
import { NavLink } from "react-router";

import NavLinks from "./NavLinks";

import logoIcon from "../assets/shared/logo.svg";
import menuIcon from "../assets/shared/icon-hamburger.svg";
import closeIcon from "../assets/shared/icon-close.svg";

export default function Navbar(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  const handleOpenMenu = (): void => {
    setIsMenuOpen(true);
    requestAnimationFrame(() => {
      menuRef.current?.showModal();
    });
  };
  const handleCloseMenu = (): void => {
    setIsMenuOpen(false);
    menuRef.current?.close();
  };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");

    const closeOnDesktop = (): void => {
      if (desktop) menuRef.current?.close();
    };

    desktop.addEventListener("change", closeOnDesktop);

    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  return (
    <header className="absolute z-40 w-full top-0 left-0 px-6 md:pl-10 xl:pl-16 md:pr-0 xl:pt-10">
      <nav className="h-22 md:h-24 w-full flex items-center gap-10 justify-between">
        <NavLink
          to="/"
          className="rounded-full transition-all duration-200 hover:rotate-360 focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-white"
          aria-label="Space tourism"
        >
          <img src={logoIcon} alt="" className="w-10 md:w-auto" />
        </NavLink>

        <div className="relative hidden md:block flex-1 max-w-184 h-full bg-white/5 backdrop-blur-2xl xl:before:content-[''] xl:before:absolute before:w-140 xl:before:h-px xl:before:bg-white/25 xl:before:top-1/2 xl:before:-translate-y-1/2 xl:before:-left-132">
          <NavLinks />
        </div>

        {/* Mobile Nav Menu */}
        <div className="md:hidden">
          <button
            type="button"
            className="rounded-xs transition-all duration-200 hover:cursor-pointer hover:rotate-360 focus:outline-2 focus:outline-offset-5 focus:outline-white"
            onClick={handleOpenMenu}
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-dialog"
          >
            <img src={menuIcon} alt="" />
          </button>

          <dialog
            id="mobile-nav-dialog"
            ref={menuRef}
            className="fixed top-0 z-1000 h-screen max-h-none right-0 left-auto m-0 ml-auto w-63.5 bg-secondary/15 backdrop-blur-2xl backdrop:bg-transparent"
            onCancel={handleCloseMenu}
            onClose={handleCloseMenu}
          >
            <div className="h-22 flex items-center justify-end pr-6">
              <button
                type="button"
                className="rounded-xs transition-all duration-200 hover:cursor-pointer hover:rotate-360 focus:outline-2 focus:outline-offset-5 focus:outline-white"
                onClick={handleCloseMenu}
                aria-label="Close navigation menu"
              >
                <img src={closeIcon} alt="" />
              </button>
            </div>
            <div className="pl-8">
              <NavLinks isOpen={isMenuOpen} handleCloseMenu={handleCloseMenu} />
            </div>
          </dialog>
        </div>
      </nav>
    </header>
  );
}
