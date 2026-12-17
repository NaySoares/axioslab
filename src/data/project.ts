export interface IProjectExperience {
  index: number;
  id: string;
  name: string;
  imageUrl: string;
  url: string;
  /** true quando o link ainda é fictício/placeholder. */
  urlIsPlaceholder?: boolean;
  description: string;
  descriptionModal: string;
  status: "Em andamento" | "Concluído" | "Em breve";
  skills: string[];
}

export const projectExperiences: IProjectExperience[] = [
  {
    index: 0,
    id: "salgaapp",
    name: "SalgaApp",
    imageUrl: "",
    // PLACEHOLDER: link fictício, trocar pelo endereço real no lançamento.
    url: "https://salgaapp.example.com",
    urlIsPlaceholder: true,
    description:
      "Um consultório digital para nutricionistas que estou construindo por conta própria: pacientes, planos alimentares, agenda e financeiro.",
    descriptionModal: "Consultório digital para nutricionistas.",
    status: "Em breve",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
  },
  {
    index: 1,
    id: "tsundoku",
    name: "Tsundoku",
    imageUrl: "",
    url: "https://github.com/tsundokuapp/tsundoku-api",
    description:
      "API de uma plataforma de leitura de traduções voluntárias. Nasceu do meu interesse por livros e leitura.",
    descriptionModal: "Plataforma de leitura de traduções voluntárias.",
    status: "Em andamento",
    skills: ["Node.js", "TypeScript", "API REST", "Docker", "AWS"],
  },
  {
    index: 2,
    id: "ocs-inventory",
    name: "OCS-Inventory",
    imageUrl: "",
    url: "https://github.com/NaySoares/ocs-inventory",
    description:
      "O inventário de máquinas que customizei para a UFPA, na época do CTIC. Ficou como registro daquela fase.",
    descriptionModal: "Inventário de ativos customizado para a UFPA.",
    status: "Concluído",
    skills: ["PHP", "Node.js", "Docker", "Linux"],
  },
];
