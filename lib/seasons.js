// Sample seasons for Splash Swim Club. Change dates and prices to your club's real ones.
export const seasons = [
  {
    id: "autumn",
    name: "Autumn season",
    dates: "8 Sep – 13 Dec",
    weeks: 14,
    price: 168,
    spots: 12,
    colour: "#e3743a",
    blurb: "Back to the pool after summer. Build stamina and tidy up technique.",
  },
  {
    id: "winter",
    name: "Winter season",
    dates: "12 Jan – 28 Mar",
    weeks: 11,
    price: 132,
    spots: 4,
    colour: "#3a7be3",
    blurb: "Warm indoor pool, small groups, and a mini gala in the last week.",
  },
  {
    id: "spring",
    name: "Spring season",
    dates: "20 Apr – 27 Jun",
    weeks: 10,
    price: 120,
    spots: 0,
    colour: "#2fa36b",
    blurb: "Get water-confident before the summer holidays.",
  },
  {
    id: "summer",
    name: "Summer camp",
    dates: "20 Jul – 14 Aug",
    weeks: 4,
    price: 95,
    spots: 18,
    colour: "#e3b23a",
    blurb: "Four weeks of morning sessions, games and a water-safety badge.",
  },
];

export const levels = [
  { id: "starter", name: "Starter", ages: "4–6", note: "Can't swim yet" },
  { id: "splash", name: "Splash", ages: "6–9", note: "Swims 10 m" },
  { id: "stroke", name: "Stroke", ages: "8–12", note: "Swims 25 m" },
  { id: "squad", name: "Squad", ages: "11–16", note: "Swims 100 m" },
];

export function getSeason(id) {
  return seasons.find((s) => s.id === id);
}
