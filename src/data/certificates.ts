export interface ICertificate {
  name: string;
  description: string;
  /** Link externo; vazio renderiza sem link. */
  url: string;
  /** Logo em public/; vazio mostra as iniciais. */
  imageUrl: string;
  year: number;
}

export const certificates: ICertificate[] = [
  {
    name: "React e Node.js",
    description: "Rocketseat",
    url: "https://www.rocketseat.com.br/",
    imageUrl: "/certificates/rocketseat-logo.jpg",
    year: 2021,
  },
  {
    name: "Fundamentals of C#",
    description: "Microsoft Learn",
    url: "https://learn.microsoft.com/",
    imageUrl: "",
    year: 2024,
  },
  {
    name: "ASP.NET Core e Web API",
    description: "Curso online",
    url: "",
    imageUrl: "",
    year: 2024,
  },
];
