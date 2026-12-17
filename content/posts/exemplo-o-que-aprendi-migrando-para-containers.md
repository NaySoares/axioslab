---
title: "[Exemplo] O que aprendi migrando serviços para containers"
description: "Post de exemplo — substitua. Notas de uma migração real: de VMs para Docker e Kubernetes, e o deploy que caiu de 35 minutos para 1 minuto e meio."
date: "2025-11-20"
cover: "/dev/IMG_03.jpeg"
subject: "Pensamentos"
skills: ["Docker", "Kubernetes", "CI/CD"]
---

> Este é um post de exemplo, com números reais da minha trajetória. Substitua pelo texto completo quando for publicar.

Na UFPA, participei da migração de sistemas institucionais de máquinas virtuais para contêineres Docker, com ambiente Kubernetes implantado para sustentar os serviços críticos. Foram 4 serviços migrados e 1 implantado do zero.

O resultado mais visível foi o tempo de deploy: de uma média de 35 minutos para 1 minuto e 30 segundos — uma redução de cerca de 95%.

## O que ficou dessa experiência

1. **Deploy rápido muda o comportamento do time.** Quando publicar custa meia hora, ninguém publica; quando custa um minuto, corrigir vira rotina.
2. **Container não conserta processo.** Sem pipeline e sem disciplina de imagem, só se troca o lugar do problema.
3. **Comece pelo serviço que dói.** A migração convenceu porque resolveu uma dor concreta, não porque era a tecnologia da moda.
