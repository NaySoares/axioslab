export interface ICourse {
  id: string;
  title: string;
  url: string;
  endDate: Date;
  organization: string;
  hours: number;
}

export const courses: ICourse[] = [
  {
    id: "nodejs",
    title: "Formação em Node.js",
    endDate: new Date("2021-06-01"),
    organization: "Rocketseat",
    url: "https://www.rocketseat.com.br/",
    hours: 74
  },
  {
    id: "reactjs",
    title: "Formação em React.js",
    endDate: new Date("2022-06-01"),
    organization: "Rocketseat",
    url: "https://www.rocketseat.com.br/",
    hours: 90
  },
  {
    id: "javascript-avancado",
    title: "JavaScript Avançado",
    endDate: new Date("2023-03-14"),
    organization: "IFMG",
    url: "https://mais.ifmg.edu.br/maisifmg/",
    hours: 80
  },
  {
    id: "gestao-containers-docker",
    title: "Gestão de containers com Docker",
    endDate: new Date("2021-03-14"),
    organization: "ESR - RNP",
    url: "https://esr.rnp.br/",
    hours: 30
  }
]