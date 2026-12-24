import { redirect, type LoaderFunctionArgs } from "react-router";
import type { CrewTypes } from "../../types/space";

import { toKebabCase } from "../../utils/toKebabCase";

import data from "../../data/data.json";

const crewData = data.crew;

export function loader({
  params,
}: LoaderFunctionArgs): CrewTypes | Response | undefined {
  const name = params.name;

  if (!name) {
    const firstCrew = crewData[0];
    return redirect(`/crew/${toKebabCase(firstCrew.name)}`);
  }

  const targetCrew = crewData.find(
    (member: CrewTypes) => toKebabCase(member.name) === name,
  );

  return targetCrew;
}
