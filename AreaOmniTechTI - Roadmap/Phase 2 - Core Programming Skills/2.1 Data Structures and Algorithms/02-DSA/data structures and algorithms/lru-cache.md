
---

# 📄 09-lru-cache.md (CAI MUITO)

```md
# LRU CACHE

## Estrutura
- HashMap → acesso O(1)
- Doubly Linked List → remoção O(1)

## Pergunta clássica:
"Explique como você implementaria um LRU Cache."

Resposta esperada:
- get(): move nó para frente
- put(): remove o menos usado se cheio
