import { redirect, type LoaderFunctionArgs } from "react-router";
import type { DestinationTypes } from "../../types/space";

import data from "../../data/data.json";
const destinations = data.destinations;

export function loader({
  params,
}: LoaderFunctionArgs): DestinationTypes | Response | undefined {
  const name = params.name;

  if (!name) {
    const firstDest = destinations[0];
    return redirect(`/destination/${firstDest.name.toLowerCase()}`);
  }
  const targetDest = destinations.find(
    (dest: DestinationTypes) => dest.name.toLowerCase() === name.toLowerCase(),
  );
  return targetDest;
}
