export type WarmupMethod = {
  id: "airfryer" | "oven" | "magnetron";
  label: string;
  temperature: string;
  time: string;
  steps: string[];
};

/** Voorbeeldwaarden: nog niet definitief. */
export const warmupMethods: WarmupMethod[] = [
  {
    id: "airfryer",
    label: "Airfryer",
    temperature: "160 °C",
    time: "3 tot 5 minuten",
    steps: [
      "Verwarm de airfryer voor op 160 °C.",
      "Leg de oliebollen naast elkaar in de mand, zonder dat ze elkaar raken.",
      "Verwarm 3 tot 5 minuten, tot ze doorwarm en krokant zijn.",
      "Strooi pas daarna verse poedersuiker over de oliebollen.",
    ],
  },
  {
    id: "oven",
    label: "Oven",
    temperature: "180 °C",
    time: "5 tot 8 minuten",
    steps: [
      "Verwarm de oven voor op 180 °C.",
      "Leg de oliebollen op een bakplaat met bakpapier.",
      "Verwarm 5 tot 8 minuten, tot ze doorwarm zijn.",
      "Strooi pas daarna verse poedersuiker over de oliebollen.",
    ],
  },
  {
    id: "magnetron",
    label: "Magnetron",
    temperature: "Middelhoog vermogen",
    time: "15 tot 20 seconden per oliebol",
    steps: [
      "Leg de oliebol op een bord.",
      "Verwarm 15 tot 20 seconden op middelhoog vermogen.",
      "Laat de oliebol een minuutje rusten, want de binnenkant kan heet zijn.",
      "Let op: uit de magnetron wordt de buitenkant zachter dan uit de airfryer of oven.",
    ],
  },
];
