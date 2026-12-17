export interface IProfessionalExperience {
  index: number;
  id: string;
  company: string;
  /** Logo em public/; vazio mostra as iniciais da empresa. */
  imageUrl: string;
  url: string;
  /** true quando o link ainda é fictício/placeholder. */
  urlIsPlaceholder?: boolean;
  localization: string;
  /** "AAAA-MM" */
  initialDate: string;
  /** "AAAA-MM" ou null quando é o período atual. */
  endDate: string | null;
  position: string;
  isCurrent: boolean;
  description: string;
  technologies: string[];
  details?: string[];
  skills: string[];
}

export const professionalExperiences: IProfessionalExperience[] = [
  {
    index: 0,
    id: "ctic-estagio",
    company: "CTIC - UFPA",
    imageUrl: "/experiences/ctic-logo.jpg",
    url: "https://www.ctic.ufpa.br/",
    localization: "Belém, PA",
    initialDate: "2018-08",
    endDate: "2021-03",
    position: "Estagiário de Suporte Técnico",
    isCurrent: false,
    description:
      "Foi onde comecei: o centro que cuida da infraestrutura de TI da UFPA. Entrei como estagiário de suporte e fui ficando.",
    technologies: ["Linux", "Docker", "PostgreSQL"],
    details: [
      "Preparava cursos e máquinas para a qualificação de servidores federais pela UFPA e pela RNP. Aprendi mais de rede e de gente do que eu esperava.",
    ],
    skills: ["Linux", "Docker", "PostgreSQL"],
  },
  {
    index: 1,
    id: "ctic",
    company: "CTIC - UFPA",
    imageUrl: "/experiences/ctic-logo.jpg",
    url: "https://www.ctic.ufpa.br/",
    localization: "Belém, PA",
    initialDate: "2021-03",
    endDate: "2023-07",
    position: "Analista de Segurança e Infraestrutura",
    isCurrent: false,
    description:
      "Depois do estágio, passei a cuidar de segurança e infraestrutura: servidores, redes e os sistemas que a universidade usa todos os dias.",
    technologies: [
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "Linux",
      "PHP",
      "Python",
      "Node.js",
      "React",
      "API REST",
      "AWS",
    ],
    details: [
      "Customizei e implantei o software que mapeava o parque de máquinas da universidade — foi meu primeiro sistema de verdade em produção.",
      "Participei da migração dos sistemas institucionais de máquinas virtuais para containers, com Kubernetes. Foi ali que infraestrutura virou assunto meu.",
      "Com a migração, publicar uma versão nova deixou de ser um ritual demorado e virou rotina.",
      "Trabalhei junto dos times de redes e datacenter em incidentes de segurança — invasões, DDoS, identidade digital roubada.",
      "Também cuidava das redes de acesso e das configurações de firewall.",
    ],
    skills: [
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "Linux",
      "PHP",
      "Python",
      "Node.js",
      "React",
      "API REST",
      "AWS",
    ],
  },
  {
    index: 2,
    id: "touch",
    company: "Touch Health",
    imageUrl: "/experiences/touch-logo.png",
    url: "https://touchhealth.com.br/",
    localization: "Remoto",
    initialDate: "2023-07",
    endDate: "2026-06",
    position: "Desenvolvedor Full Stack",
    isCurrent: false,
    description:
      "Empresa de tecnologia para laboratórios e hospitais. Foi onde passei a trabalhar com sistemas de saúde — software que, quando para, atrapalha exame e consulta de gente de verdade.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "Angular",
      "Node.js",
      "API REST",
      "Hibernate",
      "PostgreSQL",
      "Oracle SQL",
      "JUnit",
      "Docker",
    ],
    details: [
      "Desenvolvi e mantive APIs em Java e Spring Boot e aplicações web em React, integradas aos sistemas internos de laboratórios e hospitais.",
      "Escrevi testes de unidade, integração e regressão numa base de código grande e antiga — aprendi a mexer sem quebrar o que já funcionava.",
      "Coordenei o mapeamento de cobertura de testes do que o time já tinha entregue.",
      "Planejei e dei cursos internos sobre a migração do front-end para React. Ensinar foi um jeito bom de aprender.",
    ],
    skills: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "Angular",
      "Node.js",
      "API REST",
      "Hibernate",
      "PostgreSQL",
      "Oracle SQL",
      "JUnit",
      "Docker",
    ],
  },
  {
    index: 3,
    id: "independente",
    company: "Desenvolvimento independente",
    imageUrl: "",
    // PLACEHOLDER: link fictício do SalgaApp, trocar pelo endereço real no lançamento.
    url: "https://salgaapp.example.com",
    urlIsPlaceholder: true,
    localization: "Remoto",
    initialDate: "2026-07",
    endDate: null,
    position: "Desenvolvedor Full Stack independente",
    isCurrent: true,
    description:
      "Período dedicado a construir produtos e projetos próprios, da ideia à publicação: decisões de produto, código, infraestrutura e tudo que fica entre uma coisa e outra.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "API REST",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Tailwind CSS",
    ],
    details: [
      "SalgaApp — consultório digital para nutricionistas, com pacientes, planos alimentares, agenda e o financeiro da prática. Link público em breve; o endereço ainda é fictício.",
      "Cada projeto novo entra aqui como um item a mais, sem precisar reescrever o período.",
    ],
    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "API REST",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Tailwind CSS",
    ],
  },
];
