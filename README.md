# Frontend Mentor - Space tourism website solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

### Screenshot

|                                     Home Page                                     |                                        Destination Page                                         |
| :-------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/home-screenshot.png" width="100%" alt="Home Page" /> | <img src="./docs/screenshots/destination-screenshot.png" width="100%" alt="Destination Page" /> |

|                                     Crew Page                                     |                                        Technology Page                                        |
| :-------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/crew-screenshot.png" width="100%" alt="Crew Page" /> | <img src="./docs/screenshots/technology-screenshot.png" width="100%" alt="Technology Page" /> |

### Links

- [GitHub Repository](https://github.com/mustafa-abu-eisha/space-tourism-ts)
- [Live Demo](https://space-tourism-ts-live.pages.dev/)

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- [React](https://react.dev/) - JS library
- [TypeScript](https://www.typescriptlang.org/) - Strongly typed JavaScript
- [Vite](https://vite.dev/) - Fast build tool and dev server
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [React Router](https://reactrouter.com/) - Client-side routing for multi-page navigation
- [Cloudflare Pages](https://pages.cloudflare.com/) - Deployment and hosting

### What I learned

Building this multi-page application helped me strengthen my skills in structuring scalable React + TypeScript projects and managing client-side navigation seamlessly with React Router.

Some key highlights from this build:

- **Type-safe data handling:** Defining strict TypeScript interfaces for the JSON data (`destinations`, `crew`, and `technology`) to ensure type safety across all pages and interactive tabs.
- **Responsive background management:** Switching full-bleed background images dynamically across pages and breakpoints (mobile, tablet, desktop) using Tailwind CSS utility classes.
- **Client-side routing:** Implementing nested layouts and active navigation indicators (`NavLink`) with React Router.

Example of the TypeScript interface used to structure the space data:

```ts
export interface DestinationTypes {
  name: string;
  image: string;
  description: string;
  distance: string;
  travel: string;
}
```

Example of dynamic active link styling with `NavLink`:

```tsx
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
```

### Continued development

In future projects, I want to continue focusing on:

- Adding smooth page and tab transition animations (e.g., with Framer Motion) while maintaining strict design fidelity.
- Enhancing keyboard navigation and ARIA attributes for interactive tab lists to achieve even better accessibility.
- Writing cleaner, more granular commit histories and organizing complex UI logic into reusable custom hooks.

### Useful resources

- [React Router Documentation](https://reactrouter.com/) - Essential guide for setting up routes, layouts, and `NavLink` active states.
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - A great reference for typing JSON data and component props cleanly.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Helpful for fine-tuning responsive breakpoints, custom fonts, and arbitrary values to match the Figma design.

## Author

- [Frontend Mentor Profile](https://www.frontendmentor.io/profile/mustafa-abu-eisha)
- [GitHub Profile](https://github.com/mustafa-abu-eisha)
- [LinkedIn Profile](https://www.linkedin.com/in/mustafaabueisha)

## Acknowledgments

Thanks to Frontend Mentor for providing realistic design challenges that help improve frontend development skills through hands-on practice.
