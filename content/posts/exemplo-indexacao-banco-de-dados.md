---
title: "[Exemplo] Indexação de banco de dados: o truque de desempenho que ninguém explica"
description: "Post de exemplo para mostrar o formato do blog — substitua pelo texto real. Um índice bem colocado pode valer mais que mil linhas de refatoração."
date: "2026-01-15"
cover: "/posts/post-01.jpg"
subject: "Banco de Dados"
skills: ["PostgreSQL", "Performance", "SQL"]
---

> Este é um post de exemplo, criado para mostrar como o blog funciona. Apague ou substitua este arquivo em `content/posts/` pelo texto real.

Quando uma consulta fica lenta, o primeiro reflexo costuma ser mexer no código da aplicação: adicionar cache, paginar, refatorar. Às vezes o problema está em outro lugar — o banco está lendo a tabela inteira para encontrar meia dúzia de linhas.

## O que um índice faz

Um índice é uma estrutura auxiliar que o banco mantém ordenada pela coluna indexada. Em vez de varrer todas as linhas, ele salta direto para as que interessam, como o índice remissivo de um livro.

```sql
CREATE INDEX idx_pedidos_cliente
  ON pedidos (cliente_id);
```

## Quando ele não ajuda

Índice não é gratuito: cada escrita precisa atualizar todos os índices da tabela, e eles ocupam espaço. Indexar tudo é trocar um problema de leitura por um problema de escrita.

- Indexe colunas usadas em filtros e junções frequentes.
- Meça antes e depois com `EXPLAIN ANALYZE`.
- Remova índices que ninguém usa.

A regra prática: uma linha de SQL bem colocada pode valer mais que mil linhas de código — desde que você meça o efeito dela.
