export interface ICourse {
  id: string;
  title: string;
  url: string;
  /** "AAAA-MM" */
  endDate: string;
  organization: string;
  hours: number;
}

export const courses: ICourse[] = [
  {
    id: "nodejs",
    title: "Formação em Node.js",
    endDate: "2021-06",
    organization: "Rocketseat",
    url: "https://www.rocketseat.com.br/",
    hours: 74,
  },
  {
    id: "reactjs",
    title: "Formação em React.js",
    endDate: "2022-06",
    organization: "Rocketseat",
    url: "https://www.rocketseat.com.br/",
    hours: 90,
  },
  {
    id: "javascript-avancado",
    title: "JavaScript Avançado",
    endDate: "2023-03",
    organization: "IFMG",
    url: "https://mais.ifmg.edu.br/maisifmg/",
    hours: 80,
  },
  {
    id: "gestao-containers-docker",
    title: "Gestão de containers com Docker",
    endDate: "2021-03",
    organization: "ESR - RNP",
    url: "https://esr.rnp.br/",
    hours: 30,
  },
];
