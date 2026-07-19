export const universities = [
  { id: "uottawa", name: { fr: "Université d’Ottawa", en: "University of Ottawa" }, province: "ON" },
  { id: "carleton", name: { fr: "Université Carleton", en: "Carleton University" }, province: "ON" },
  { id: "mcgill", name: { fr: "Université McGill", en: "McGill University" }, province: "QC" },
  { id: "ubc", name: { fr: "Université de la Colombie-Britannique", en: "University of British Columbia" }, province: "BC" },
  { id: "ualberta", name: { fr: "Université de l’Alberta", en: "University of Alberta" }, province: "AB" },
  { id: "dalhousie", name: { fr: "Université Dalhousie", en: "Dalhousie University" }, province: "NS" }
];

export const enrollmentData = [
  ["uottawa",2019,35010,8060],["uottawa",2020,36190,8450],["uottawa",2021,37480,8990],["uottawa",2022,38820,9440],["uottawa",2023,40210,9890],["uottawa",2024,41560,10320],
  ["carleton",2019,25150,4070],["carleton",2020,25890,4210],["carleton",2021,26410,4380],["carleton",2022,27120,4610],["carleton",2023,27860,4800],["carleton",2024,28440,4960],
  ["mcgill",2019,30080,9700],["mcgill",2020,30520,10140],["mcgill",2021,31210,10620],["mcgill",2022,31860,11050],["mcgill",2023,32590,11510],["mcgill",2024,33320,12040],
  ["ubc",2019,45550,16820],["ubc",2020,46610,17490],["ubc",2021,47980,18250],["ubc",2022,49220,19010],["ubc",2023,50670,19780],["ubc",2024,52140,20560],
  ["ualberta",2019,31920,7360],["ualberta",2020,32610,7540],["ualberta",2021,33480,7820],["ualberta",2022,34250,8100],["ualberta",2023,35140,8390],["ualberta",2024,36020,8670],
  ["dalhousie",2019,16480,3820],["dalhousie",2020,17050,3980],["dalhousie",2021,17620,4160],["dalhousie",2022,18290,4370],["dalhousie",2023,19010,4560],["dalhousie",2024,19760,4770]
].map(([university, year, domestic, international]) => ({ university, year, domestic, international, total: domestic + international }));

export const provinces = {
  ALL: { fr: "Toutes les provinces", en: "All provinces" },
  ON: { fr: "Ontario", en: "Ontario" }, QC: { fr: "Québec", en: "Quebec" },
  BC: { fr: "Colombie-Britannique", en: "British Columbia" }, AB: { fr: "Alberta", en: "Alberta" },
  NS: { fr: "Nouvelle-Écosse", en: "Nova Scotia" }
};
