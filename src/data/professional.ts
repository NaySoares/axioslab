export interface IProfessionalExperience {
  index: number;
  id: string;
  company: string;
  imageUrl: string;
  url: string;
  localization: string;
  initialDate: Date;
  endDate: Date;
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
    initialDate: new Date("2018-08-01"),
    endDate: new Date("2020-08-01"),
    position: "Estagiário de Suporte Técnico",
    isCurrent: false,
    description: "CTIC é o orgão responsável por fornecer suporte técnico e infraestrutura de TI para a universidade, incluindo a gestão de redes, servidores, segurança da informação e suporte aos usuários.",
    technologies: ["Docker", "PostgreSQL", "Linux"],
    details: ["Atuação na preparação de cursos e de máquinas para qualificação de servidores federais pela Universidade Federal do Pará e pela RNP, a nível nacional."],
    skills: ["Docker", "PostgreSQL", "Linux"]
  },
  {
    index: 1,
    id: "ctic",
    company: "CTIC - UFPA",
    imageUrl: "/experiences/ctic-logo.jpg",
    url: "https://www.ctic.ufpa.br/",
    localization: "Belém, PA",
    initialDate: new Date("2021-03-01"),
    endDate: new Date("2023-07-01"),
    position: "Analista de Segurança e Infraestrutura",
    isCurrent: false,
    description: "CTIC é o orgão responsável por fornecer suporte técnico e infraestrutura de TI para a universidade, incluindo a gestão de redes, servidores, segurança da informação e suporte aos usuários.",
    technologies: ["Docker", "PostgreSQL", "Linux", "Kubernetes", "PHP", "Python", "NodeJS", "React", "API REST", "AWS", "Cloud"],
    details: ["Implantei ambiente Kubernetes e participei da migração dos sistemas críticos institucionais de VMs para containers Docker, aumentando a resiliência e facilitando deploys automatizados.", "Responsável direto pela customização, implementação e implantação do software de mapeamento de máquinas do parque digital da Universidade Federal do Pará.", "Atuei em conjunto com times de segurança, redes e datacenter em análises e contingência de incidentes de segurança, tais como invasões, ataques DDoS, furto de identidade digital, etc.", "Agi na manutenção e atualização de redes de acesso, análises e configurações de firewall."],
    skills: ["Docker", "PostgreSQL", "Linux", "Kubernetes", "PHP", "Python", "NodeJS", "React", "API REST", "AWS", "Cloud"]
  },
  {
    index: 2,
    id: "touch",
    company: "Touch Health",
    imageUrl: "/experiences/touch-logo.png",
    url: "https://touchhealth.com.br/",
    localization: "Remoto",
    initialDate: new Date("2023-07-01"),
    endDate: new Date("2026-07-01"),
    position: "Desenvolvedor Full Stack",
    isCurrent: false,
    description: "Touch Health é uma empresa de tecnologia da saúde que fornece soluções digitais para os maiores laboratórios e hospitais do Brasil como Sírio-Libanês, Albert Einstein, Grupo DASA e Fleury. Seus sistemas garentem centenas de milhões de exames por ano e mais de 2 milhões de agendamentos mensais.",
    technologies: ["Docker", "PostgreSQL", "Oracle SQL", "Java", "JUnit", "React", "Angular", "NodeJs", "API REST", "Hibernate", "Spring Boot"],
    details: ["Coordenei o mapeamento de cobertura de testes em tarefas entregues nos sprints anteriores.", "Planejei e ministrei cursos para colaboradores com foco em migrar e modernizar o front-end dos sistemas com React.", "Desenvolvi e mantive sistemas e APIs REST integradas a sistemas LIS/HIS de grandes laboratórios e hospitais — incluindo Grupo DASA, Fleury, Albert Einstein, Sírio-Libanês e Beneficente Portuguesa — em uma rede que processa centenas de milhões de exames por ano e mais de 2 milhões de agendamentos mensais.", "Implementei testes de unidade, testes de integração e de regressão em ampla base de código mantendo a qualidade de entregas e garantido deploys limpos sem intercorrências."],
    skills: ["Docker", "PostgreSQL", "Oracle SQL", "Java", "JUnit", "React", "Angular", "NodeJs", "API REST", "Hibernate", "Spring Boot", "Tailwind"]
  }
]