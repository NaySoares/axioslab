export interface IProjectExperience {
  index: number;
  id: string;
  name: string;
  imageUrl: string;
  url: string;
  description: string;
  descriptionModal: string;
  status: "Em andamento" | "Concluído";
  skills: string[];
}

export const projectExperiences: IProjectExperience[] = [
  {
    index: 0,
    id: "tsundoku",
    name: "Tsundoku",
    imageUrl: "/projects/tsundoku-logo.png",
    url: "https://github.com/axioslab/tsundoku",
    description: "Tsundoku é uma aplicação web para gerenciamento de livros e leitura, desenvolvida com React e TypeScript.",
    descriptionModal: "Aplicação web para leitura de traduções voluntárias.",
    status: "Em andamento",
    skills: ["react", "typescript", "tailwind", "python", "mysql", ".net", "aws", "nodejs"]
  },
]