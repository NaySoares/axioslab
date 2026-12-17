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
      "Centro de Tecnologia da Informação e Comunicação da Universidade Federal do Pará, responsável pela infraestrutura de TI, redes, servidores e suporte aos usuários da universidade.",
    technologies: ["Linux", "Docker", "PostgreSQL"],
    details: [
      "Atuação na preparação de cursos e de máquinas para qualificação de servidores federais pela UFPA e pela RNP (Rede Nacional de Ensino e Pesquisa), em nível nacional.",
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
      "Centro de Tecnologia da Informação e Comunicação da Universidade Federal do Pará, responsável pela infraestrutura de TI, redes, servidores, segurança da informação e suporte aos usuários da universidade.",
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
      "Cataloguei cerca de 4.200 máquinas no mapeamento do parque digital da UFPA, cobrindo mais de 85% dos setores administrativos e laboratórios conectados à rede, como responsável direto pela customização, implementação e implantação do software de mapeamento.",
      "Implantei ambiente Kubernetes e participei da migração de sistemas críticos institucionais de máquinas virtuais para contêineres Docker: 4 serviços migrados e 1 implantado do zero.",
      "Reduzi o tempo médio de novos deploys dos serviços em cerca de 95%, de 35 minutos para 1 minuto e 30 segundos, aumentando a resiliência e facilitando deploys automatizados.",
      "Atuei com times de segurança, redes e datacenter em análise e contingência de incidentes de segurança, como invasões, ataques DDoS e furto de identidade digital.",
      "Realizei manutenção e atualização de redes de acesso, análises e configurações de firewall.",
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
      "Empresa de tecnologia da saúde que fornece soluções digitais para grandes laboratórios e hospitais do Brasil, como Sírio-Libanês, Albert Einstein, Grupo DASA e Fleury, em uma rede que processa centenas de milhões de exames por ano e mais de 2 milhões de agendamentos mensais.",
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
      "Desenvolvi e mantive APIs REST em Java e Spring Boot e aplicações web em React integradas a sistemas LIS/HIS de grandes laboratórios e hospitais, incluindo Grupo DASA, Fleury, Hospital Israelita Albert Einstein, Hospital Sírio-Libanês e Beneficente Portuguesa.",
      "Implementei testes de unidade, de integração e de regressão com JUnit, Mockito e Jest em ampla base de código, mantendo a qualidade das entregas e deploys sem intercorrências.",
      "Coordenei o mapeamento de cobertura de testes em tarefas entregues em sprints anteriores.",
      "Planejei e ministrei cursos para colaboradores com foco em migração e modernização do front-end dos sistemas com React.",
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
      "Construção do SalgaApp, o consultório digital da nutricionista: pacientes, medições e evolução, planos alimentares, agenda e o financeiro da prática em um só lugar. Produto próprio, do desenho à infraestrutura.",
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
      "Produto completo construído de forma independente: cadastro e histórico de pacientes, planos alimentares a partir de base de alimentos, agendamento e controle financeiro da prática.",
      "Assinatura, e-mails transacionais, geração de PDFs e segurança de conta tratados como parte do produto, não como acessórios.",
      "Link público em breve — o endereço acima ainda é fictício.",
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
