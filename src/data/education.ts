export interface IEducationExperience {
  index: number;
  id: string;
  institution: string;
  course: string;
  imageUrl: string;
  url: string;
  /** "AAAA-MM" */
  initialDate: string;
  /** "AAAA-MM" */
  endDate: string;
  status: "Atual" | "Graduado" | "Concluído" | "Incompleto";
  skills: string[];
}

export const educationExperiences: IEducationExperience[] = [
  {
    index: 0,
    id: "unama",
    institution: "Universidade da Amazônia (UNAMA) — Belém, PA",
    course: "Bacharelado em Ciência da Computação",
    imageUrl: "/education/unama-logo.png",
    url: "https://www.unama.br/institucional/nacional",
    initialDate: "2024-02",
    endDate: "2027-12",
    status: "Atual",
    skills: [],
  },
];
