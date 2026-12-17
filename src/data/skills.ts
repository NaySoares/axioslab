export interface ISkill {
  id: string
  skill: string;
  category: string[];
  related: {
    type: "professional" | "education" | "project";
    id: string;
  }[];
}

export const skills: ISkill[] = [
  {
    id: "docker",
    skill: "Docker",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic-estagio"
      },
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "postgresql",
    skill: "PostgreSQL",
    category: ["Database", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic-estagio"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "oracle",
    skill: "Oracle SQL",
    category: ["Database", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "sql",
    skill: "SQL",
    category: ["Database", "Linguagens", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "project",
        id: "tsundoku"
      }
    ]
  },
  {
    id: "mongodb",
    skill: "MongoDB",
    category: ["Database", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "mysql",
    skill: "MySQL",
    category: ["Database", "Tudo"],
    related: [
      {
        type: "project",
        id: "tsundoku"
      }
    ]
  },
  {
    id: "python",
    skill: "Python",
    category: ["Linguagens", "API", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "project",
        id: "tsundoku"
      }
    ]
  },
  {
    id: "java",
    skill: "Java",
    category: ["Linguagens", "API", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "typescript",
    skill: "TypeScript",
    category: ["Linguagens", "API", "Tudo"],
    related: [
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "api-rest",
    skill: "API REST",
    category: ["API", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "nodejs",
    skill: "NodeJS",
    category: ["Frameworks", "Linguagens", "API", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "c#",
    skill: "C#",
    category: ["Linguagens", "API", "Tudo"],
    related: [
      {
        type: "project",
        id: "tsundoku"
      }
    ]
  },
  {
    id: ".net",
    skill: ".NET",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "project",
        id: "tsundoku"
      }
    ]
  },
  {
    id: "react",
    skill: "React",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "angular",
    skill: "Angular",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "hibernate",
    skill: "Hibernate",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "spring-boot",
    skill: "Spring Boot",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "linux",
    skill: "Linux",
    category: ["Plataformas", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic-estagio"
      }
    ]
  },
  {
    id: "kubernetes",
    skill: "Kubernetes",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "php",
    skill: "PHP",
    category: ["Linguagens", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "aws",
    skill: "AWS",
    category: ["Plataformas", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "project",
        id: "tsundoku"
       },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  },
  {
    id: "cloud",
    skill: "Cloud",
    category: ["Plataformas", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "independente"
      }
    ]
  },
  {
    id: "ci-cd",
    skill: "CI/CD",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "groovy",
    skill: "Groovy",
    category: ["Linguagens", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "swagger",
    skill: "Swagger",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "jest",
    skill: "Jest",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "junit",
    skill: "JUnit",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "apache-maven",
    skill: "Apache Maven",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "vmware",
    skill: "VMWare",
    category: ["Plataformas", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "ctic-estagio"
      }
    ]
  },
  {
    id: "pfsense",
    skill: "PFSense",
    category: ["Plataformas", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "ctic-estagio"
      }
    ]
  },
  {
    id: "grafana",
    skill: "Grafana",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "ctic"
      },
      {
        type: "professional",
        id: "touch"
      }
    ]
  },
  {
    id: "sonarqube",
    skill: "SonarQube",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "jenkins",
    skill: "Jenkins",
    category: ["DevOps", "Tudo"],
    related: [
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "ctic"
      }
    ]
  },
  {
    id: "tailwind",
    skill: "Tailwind CSS",
    category: ["Frameworks", "Tudo"],
    related: [
      {
        type: "project",
        id: "tsundoku"
      },
      {
        type: "professional",
        id: "touch"
      },
      {
        type: "professional",
        id: "independente"
      },
      {
        type: "project",
        id: "salgaapp"
      }
    ]
  }
]

export const listCategories = [
  "Tudo",
  "API",
  "Database",
  "DevOps",
  "Frameworks",
  "Linguagens",
  "Plataformas",
]