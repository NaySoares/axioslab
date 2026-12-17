---
title: "Por que arquivos JSON não aceitam comentários?"
description: "Pequena curiosidade de como um arquivo JSON funciona e por que funciona da forma que é"
date: "2026-12-17"
cover: "/posts/json-validation-error.jpg"
subject: "Curiosidades"
skills: ["DevOps", "API"]
---

O JSON, quando foi projetado no início, aceitava comentários, inclusive // e /* */.

Depois, Douglas Crockford, o criador do JSON, descobriu que algumas pessoas começaram a esconder instruções de análise nos comentários, o que poderia fazer com que programas diferentes interpretassem os mesmos dados de maneiras diferentes. Então ele simplesmente eliminou os comentários.

É como se alguém escrevesse às escondidas regras de aprovação no campo de observações de um formulário de reembolso, e o criador, no fim, acabasse cancelando o campo de observações.

Desde então, os programadores que só queriam escrever umas poucas linhas de observações também acabaram pagando o pato.
