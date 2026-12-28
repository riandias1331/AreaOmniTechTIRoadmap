O que é Docker Network?
Quando você roda containers, eles precisam se comunicar entre si (ex: sua API Node.js precisa falar com o container do Postgres).
Por padrão, Docker cria uma rede isolada pra cada container. Docker Network é o sistema que gerencia essas conexões.
Tipos principais de redes no Docker (os que você realmente usa)




TipoIsolamentoComunicaçãoQuando usar?Exemplo práticobridgeMédioSó entre containers na mesma redePadrão e mais usado em desenvolvimentoDocker Compose usa bridge por defaulthostNenhumContainer usa rede do host diretamentePerformance máxima, mas menos seguroRaro em prod, bom pra testes locaisnoneTotalNenhuma redeContainer isolado (ex: tarefas únicas)RarooverlayAltoEntre hosts diferentes (swarm)Produção em cluster (multi-máquina)Kubernetes/Docker Swarm
Você vai usar 99% do tempo: bridge (especialmente com Docker Compose).
Como funciona na prática (Docker Compose)
Quando você usa docker-compose.yml, o Compose cria automaticamente uma rede bridge com nome do projeto (ex: meu-projeto_default).
Exemplo do seu projeto típico:
YAMLversion: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - postgres
      - mongo
    environment:
      - DATABASE_URL=postgresql://user:pass@postgres:5432/dbname
      - MONGO_URL=mongodb://mongo:27017/dbname

  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: dbname
    ports:
      - "5432:5432"

  mongo:
    image: mongo:6
    ports:
      - "27017:27017"

# Rede criada automaticamente
O que acontece aqui?

Docker Compose cria uma rede bridge chamada meu-projeto_default (ou o nome do seu projeto).
Todos os containers (api, postgres, mongo) são conectados automaticamente nessa rede.
Dentro da rede, os containers se comunicam pelo nome do serviço (não pelo IP):
api acessa postgres com postgres:5432 (não precisa de IP fixo!)
api acessa mongo com mongo:27017


Isso é mágico e elimina a dor de cabeça de IPs dinâmicos.
Comandos úteis pra entender e controlar redes
Bash# Ver todas as redes
docker network ls

# Ver detalhes de uma rede (ex: nome do seu compose)
docker network inspect meu-projeto_default

# Criar uma rede manualmente (se precisar)
docker network create minha-rede-custom

# Rodar container em rede específica
docker run -d --network minha-rede-custom --name meu-app nginx

# Conectar um container existente em uma rede
docker network connect minha-rede-custom meu-container
Exemplo avançado: Rede custom + alias (muito útil)
Se quiser mais controle ou nomes diferentes:
YAMLversion: '3.8'

services:
  api:
    build: .
    networks:
      backend:
        aliases:
          - backend-api  # nome alternativo pra acessar

  postgres:
    image: postgres:15
    networks:
      - backend

networks:
  backend:
    driver: bridge
Agora você pode acessar o Postgres como postgres:5432 ou backend-api:5432 (se quiser).
Resumo rápido (o que você precisa saber pra ser júnior)

Docker Compose cria rede bridge automaticamente → containers falam pelo nome do serviço.
Use depends_on pra garantir ordem de inicialização.
Nunca use IP fixo em produção — sempre use nome do serviço.
Rede bridge é segura (isolada do host) e suficiente pra 95% dos casos.
Em produção multi-host → overlay (mas isso é mais DevOps sênior).

Desafio prático pra você hoje

Rode seu projeto com Docker Compose.
Entre no container da API:Bashdocker compose exec api bash
Teste a conexão:Bashping postgres
ping mongo
curl http://postgres:5432  # vai dar erro, mas mostra que conecta
Veja a rede:Bashdocker network ls
docker network inspect <nome-da-rede>