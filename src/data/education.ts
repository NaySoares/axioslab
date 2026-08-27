export interface IEducationExperience {
  index: number;
  id: string;
  institution: string;
  course: string;
  imageUrl: string;
  url: string;
  initialDate: Date;
  endDate: Date;
  status: "Atual" | "Graduado" | "Concluído" | "Incompleto";
  skills: string[];
}

export const educationExperiences: IEducationExperience[] = [
  {
    index: 0,
    id: "unama",
    institution: "Universidade da Amazônia",
    course: "Bacharelado em Ciência da Computação",
    imageUrl: "/education/unama-logo.png",
    url: "https://www.unama.br/institucional/nacional",
    initialDate: new Date("2024-01-04"),
    endDate: new Date("2027-12-01"),
    status: "Atual",
    skills: []
  },
  {
    index: 1,
    id: "ufpa",
    institution: "Universidade Federal do Pará",
    course: "Mestrado em Ciência da Computação",
    imageUrl: "/education/ufpa-logo.jpg",
    url: "https://ppgcc.propesp.ufpa.br/index.php/br/",
    initialDate: new Date("2026-01-04"),
    endDate: new Date("2026-08-01"),
    status: "Atual",
    skills: []
  }
]