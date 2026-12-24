import { redirect, type LoaderFunctionArgs } from "react-router";
import type { TechnologyTypes } from "../../types/space";

import data from "../../data/data.json";
import { toKebabCase } from "../../utils/toKebabCase";
const technologies = data.technology;

export function loader({
  params,
}: LoaderFunctionArgs): Response | TechnologyTypes | undefined {
  const name = params.name;

  if (!name) {
    const firstTech = technologies[0];
    return redirect(`/technology/${toKebabCase(firstTech.name)}`);
  }

  const targetTech = technologies.find(
    (tech: TechnologyTypes) => toKebabCase(tech.name) === name,
  );

  return targetTech;
}
