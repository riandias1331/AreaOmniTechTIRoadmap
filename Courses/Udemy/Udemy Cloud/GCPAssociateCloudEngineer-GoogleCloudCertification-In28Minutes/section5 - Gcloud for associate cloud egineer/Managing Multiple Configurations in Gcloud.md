Markdown# Google Cloud (gcloud) – Gerenciando Múltiplas Configurações

Bem-vindo de volta!  
Nesta aula vamos aprender como trabalhar com **múltiplas configurações do gcloud** — essencial quando você tem vários projetos (dev, QA, staging, pessoal, trabalho etc.) na mesma máquina.

## Por que usar múltiplas configurações?
- Trabalhar em projetos diferentes sem precisar ficar trocando conta/projeto manualmente
- Evitar erros de deploy no projeto errado
- Alternar rapidamente entre ambientes

## Comandos principais: `gcloud config configurations`

| Comando                                   | Descrição                                      |
|-------------------------------------------|------------------------------------------------|
| `gcloud config configurations list`      | Lista todas as configurações                   |
| `gcloud config configurations create NOME`| Cria **e ativa** uma nova configuração         |
| `gcloud config configurations activate NOME` | Ativa uma configuração existente          |
| `gcloud config configurations describe NOME` | Mostra detalhes de uma configuração         |
| `gcloud config configurations delete NOME`   | Remove uma configuração                       |

## Exemplo prático passo a passo

### 1. Listar configurações existentes
```bash
gcloud config configurations list
Saída típica:
textNAME                  IS_ACTIVE  ACCOUNT              PROJECT              COMPUTE_DEFAULT_ZONE
cloud-shell-config    false      user@dominio.com     meu-projeto-antigo   -
minha-config-padrao   true       user@dominio.com     meu-projeto-novo     us-east1-b
2. Criar uma nova configuração
Bashgcloud config configurations create minha-segunda-config
→ Ela é criada e já fica ativa automaticamente
3. Definir o projeto padrão na configuração ativa
Bashgcloud config set project meu-projeto-dev
# ou usando o ID completo
gcloud config set project projeto-dev-123456
4. Trocar para outra configuração
Bashgcloud config configurations activate minha-config-padrao
5. Ver detalhes de uma configuração específica
Bashgcloud config configurations describe minha-segunda-config
6. Remover uma configuração (se precisar)
Bashgcloud config configurations delete minha-segunda-config
Dica de ouro para 2025
Crie configurações nomeadas por ambiente — fica muito mais profissional e seguro:
Bashgcloud config configurations create dev
gcloud config configurations create staging
gcloud config configurations create prod
gcloud config configurations create pessoal
Depois é só alternar com:
Bashgcloud config configurations activate prod    # nunca mais deploy errado!
Resumo rápido (só colar no seu Notion)
Markdown### Comandos gcloud config – Cheat Sheet
- Listar → `gcloud config configurations list`
- Criar + ativar → `gcloud config configurations create nome`
- Ativar → `gcloud config configurations activate nome`
- Ver detalhes → `gcloud config configurations describe nome`
- Apagar → `gcloud config configurations delete nome`
- Definir projeto → `gcloud config set project ID_DO_PROJETO`
Pronto!
Com isso você gerencia 5, 10 ou 50 projetos diferentes na mesma máquina sem dor de cabeça.
Nos vemos na próxima aula!
textPode copiar e colar direto — fica lindo no Notion com tabelas, blocos de código e hierarquia perfeita.
Versão SUPER enxuta (só os comandos – ideal para colar como referência rápida)
Markdown# gcloud – Múltiplas Configurações (Cheat Sheet 2025)

```bash
# Listar todas
gcloud config configurations list

# Criar nova (já ativa automaticamente)
gcloud config configurations create dev
gcloud config configurations create prod

# Ativar uma existente
gcloud config configurations activate prod

# Definir projeto na config ativa
gcloud config set project meu-projeto-producao

# Ver detalhes
gcloud config configurations describe dev

# Apagar
gcloud config configurations delete temp-config
