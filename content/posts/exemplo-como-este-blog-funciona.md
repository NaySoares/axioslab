---
title: "[Exemplo] Como este blog funciona: Markdown e commit"
description: "Post de exemplo — substitua. Cada post é um arquivo Markdown no repositório; publicar é commitar."
date: "2026-02-02"
cover: "/posts/post-02.jpg"
subject: "Curiosidades"
skills: ["Next.js", "Markdown"]
---

> Este é um post de exemplo. O passo a passo completo de publicação está no README do repositório.

Este blog não tem painel administrativo nem banco de dados. Cada post é um arquivo `.md` dentro de `content/posts/`, com um cabeçalho simples:

```markdown
---
title: "Título do post"
description: "Resumo de uma ou duas linhas"
date: "2026-02-02"
cover: "/posts/minha-capa.jpg"
subject: "Tecnologia"
skills: ["Next.js", "Markdown"]
---
```

Na geração do site, esses arquivos viram páginas estáticas: listagem com capa, página do post com data, tempo de leitura e metadados próprios para compartilhamento.

Publicar um texto novo é, portanto, o mesmo gesto de publicar código: escrever, revisar e commitar. O histórico do Git vira o histórico editorial — dá para ver quando cada texto nasceu e como ele mudou.
