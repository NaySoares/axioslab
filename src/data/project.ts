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
      "O consultório digital da nutricionista: pacientes, medições e evolução, planos alimentares, agenda e financeiro da prática em um só lugar.",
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
      "API REST para plataforma de leitura de traduções voluntárias, com autenticação JWT, Docker e integração com AWS e Discord.",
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
      "Sistema de inventário de ativos customizado para as necessidades da UFPA, com integrações com Discord e APIs, construção e disparo de e-mails, Docker e scripts Shell.",
    descriptionModal: "Inventário de ativos customizado para a UFPA.",
    status: "Concluído",
    skills: ["PHP", "Node.js", "Docker", "Linux"],
  },
];
