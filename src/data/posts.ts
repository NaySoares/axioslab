export interface IPost {
  id: string;
  slug: string;
  title: string;
  subject: string;
  category: string;
  skills: string[];
  description: string;
  urlImage: string;
  date: Date;
  url: string;
}

export const posts: IPost[] = [
   {
    id: "post-1",
    slug: "indexacao-de-banco-de-dados-o-truque-de-desempenho-que-ninguem-explica",
    url: "/posts/docs/stop.md",
    title: "Indexação de banco de dados: o truque de desempenho que ninguém explica",
    subject: "Banco de Dados",
    category: "database",
    skills: ["Database", "Performance", "PostgreSQL"],
    description: "Indexes pode ser muito mais eficientes para otimização do que coisas como refatoração de código, caching e adição de servidores. Uma linha de código pode ser mais eficiente do que 1000 linhas de código.",
    urlImage: "/posts/post-01.jpg",
    date: new Date("2023-01-01"),
  }
];