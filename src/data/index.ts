export interface IProject {
  name: string;
  status: string;
  statusActive: boolean;
  color: "green" | "blue" | "red" | "yellow";
  description: string;
  metadata: {
    title: string;
    qtd: number;
  }[];
  repoUrl: string;
  repoName?: string;
}

export interface IStats {
  title: string;
  info: number | string;
  description: string;
}

export const siteInfo = {
  title: "Axios Lab",
  description: "Um playground para entender como as coisas funcionam.",
  contact: "@github.com/naysoares",
  contactUrl: "https://github.com/naysoares",
};

export const projects: IProject[] = [
  {
    name: "Plex",
    status: "Ativo",
    statusActive: true,
    color: "green",
    description: "Um servidor de mídia pessoal para organizar e transmitir filmes, séries e animes.",
    metadata: [
      {
        title: "Filmes",
        qtd: 500,
      },
      {
        title: "Séries",
        qtd: 120,
      },
      {
        title: "Animes",
        qtd: 300,
      },
    ],
    repoUrl: "https://watch.plex.tv/pt-BR/me",
    repoName: "Site Oficial"
  },
  {
    name: "Kavita",
    status: "Ativo",
    statusActive: true,
    color: "blue",
    description: "Um servidor de quadrinhos, livros e mangás. Organiza e registra sua coleção, permitindo leitura online e offline.",
    metadata: [
      {
        title: "Livros",
        qtd: 120,
      },
      {
        title: "Quadrinhos",
        qtd: 80,
      },
      {
        title: "Mangás",
        qtd: 200,
      },
    ],
    repoUrl: "https://www.kavitareader.com/",
    repoName: "Site Oficial"
  },
  {
    name: "WorkGuard",
    status: "Pausado",
    statusActive: false,
    color: "red",
    description: "Um sistema de monitoramento de horas de trabalho, construido em Rust e React. Acompanha as horas trabalhadas e pausas durante o dia.",
    metadata: [
      {
        title: "Horas trabalhadas",
        qtd: 15,
      },
    ],
    repoUrl: "https://github.com/naysoares/workguard",
    repoName: "GitHub"
  },
  {
    name: "Learnix",
    status: "Em Desenvolvimento",
    statusActive: true,
    color: "yellow",
    description: "Uma plataforma de aprendizado online, com suporte a videos, documentos, podcasts e aplicação de quizzes para reforçar o aprendizado.",
    metadata: [
      {
        title: "Horas trabalhadas",
        qtd: 15,
      }
    ],
    repoUrl: "https://github.com/naysoares/learnix",
    repoName: "GitHub"
  }
];

export const stats: IStats[] = [
  {
    title: "Deploys realizados",
    info: 12,
    description: "Número total de deploys realizados no ambiente de produção (incluíndo o lab e externos)."
  },
  {
    title: "Horas no Lab",
    info: "120hrs",
    description: "Tempo total dedicado ao desenvolvimento e experimentação no Lab."
  },
  {
    title: "projetos desenvolvidos",
    info: 5,
    description: "Número total de projetos desenvolvidos no Lab."
  }
];
