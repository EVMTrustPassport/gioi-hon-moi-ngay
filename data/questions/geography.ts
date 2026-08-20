import type { QuizQuestion } from "./types";

import countriesCapitalsQuestions from "./geography/countries-capitals.json";
import continentsRegionsQuestions from "./geography/continents-regions.json";
import populationAreaQuestions from "./geography/population-area.json";
import mapDirectionsQuestions from "./geography/map-directions.json";
import mountainsRiversQuestions from "./geography/mountains-rivers.json";
import oceansSeasIslandsQuestions from "./geography/oceans-seas-islands.json";
import climateNatureQuestions from "./geography/climate-nature.json";
import vietnamGeographyQuestions from "./geography/vietnam-geography.json";
import economicGeographyQuestions from "./geography/economic-geography.json";
import worldGeographyQuestions from "./geography/world-geography.json";

export const geographyQuestions: QuizQuestion[] = [
  ...countriesCapitalsQuestions,
  ...continentsRegionsQuestions,
  ...populationAreaQuestions,
  ...mapDirectionsQuestions,
  ...mountainsRiversQuestions,
  ...oceansSeasIslandsQuestions,
  ...climateNatureQuestions,
  ...vietnamGeographyQuestions,
  ...economicGeographyQuestions,
  ...worldGeographyQuestions,
] as QuizQuestion[];