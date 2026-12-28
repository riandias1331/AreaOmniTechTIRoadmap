⚙️ Gerenciamento de Configuração: gcloud config list, set e unsetOs comandos de configuração do gcloud são cruciais para definir o ambiente ativo (projeto, conta, região e zona), simplificando a execução de comandos futuros. O entendimento das seções de configuração é a chave para usar esses comandos corretamente.1. Entendendo as Seções de ConfiguraçãoA configuração do gcloud é organizada em seções, sendo as duas mais comuns:core (Padrão): Contém propriedades fundamentais como project, account e verbosity.compute: Contém propriedades específicas do Compute Engine, como region e zone.PropriedadeSeçãoprojectcoreaccountcoreverbositycoreregioncomputezonecompute2. Listando Configurações (gcloud config list)O comando gcloud config list é usado para inspecionar as propriedades ativas.CenárioSintaxe CorretaComentárioListar Tudogcloud config listLista todas as propriedades em todas as seções.Listar Propriedade coregcloud config list account OU gcloud config list core/accountO prefixo core/ é opcional, pois é a seção padrão.Listar Propriedade computegcloud config list compute/regionObrigatório especificar a seção (compute/) para propriedades que não estão em core. O comando gcloud config list region falharia.3. Definindo Configurações (gcloud config set)O comando gcloud config set é usado para definir ou alterar o valor de uma propriedade na configuração ativa.Sintaxe Geral: gcloud config set [SEÇÃO/PROPRIEDADE] [VALOR]AçãoComando de ExemploDefinir Projeto Padrãogcloud config set project [ID_DO_PROJETO]Definir Região Padrãogcloud config set compute/region [NOME_DA_REGIÃO]Definir Zona Padrãogcloud config set compute/zone [NOME_DA_ZONA]Definir Nível de Verbosidadegcloud config set verbosity debug4. Removendo Configurações (gcloud config unset)O comando gcloud config unset remove uma propriedade da configuração ativa, desfazendo a definição de um valor padrão.AçãoComando de ExemploRemover Projeto Padrãogcloud config unset projectRemover Região Padrãogcloud config unset compute/region5. Obtendo AjudaA opção --help está disponível para todos os comandos gcloud e deve ser usada para explorar opções, sinalizadores (flags) e propriedades disponíveis.Exemplo: gcloud config set --helpA saída de ajuda lista todas as propriedades que podem ser configuradas sob diferentes seções.

...existing code...

# gcloud config — Gerenciamento de Configuração (lista, set, unset)

Os comandos `gcloud config` definem o ambiente ativo (projeto, conta, região, zona). As seções mais usadas:
- `core` — propriedades gerais: `project`, `account`, `verbosity`
- `compute` — propriedades do Compute Engine: `region`, `zone`

---

## 1. Ver configurações
Listar todas as propriedades:
```bash
gcloud config list
```

Listar uma propriedade específica:
```bash
gcloud config list core/account
gcloud config list compute/region
```

Obter somente o valor (útil em scripts):
```bash
gcloud config get-value core/project
# ou
gcloud config list --format="value(core.project)"
```

---

## 2. Definir propriedades (gcloud config set)
Sintaxe:
```bash
gcloud config set [SEÇÃO/PROPRIEDADE] [VALOR]
```

Exemplos:
```bash
gcloud config set project my-project-id
gcloud config set compute/region us-central1
gcloud config set compute/zone us-central1-a
gcloud config set account user@example.com
gcloud config set verbosity debug
```

---

## 3. Remover propriedades (gcloud config unset)
```bash
gcloud config unset project
gcloud config unset compute/region
```

---

## 4. Usar múltiplas configurações (profiles)
Criar, listar e ativar configurações nomeadas:
```bash
gcloud config configurations create dev
gcloud config configurations list
gcloud config configurations activate dev
```

---

## 5. Dicas práticas
- Em scripts/CI: autentique com `gcloud auth activate-service-account --key-file=KEY.json` antes de usar comandos que exigem permissão.
- Use `gcloud config get-value core/project` em scripts para evitar parsing da saída.
- Verifique todas as configurações com `gcloud config list --all`.
- Para ajuda detalhada:
```bash
gcloud config set --help
```

---

Pronto: esse arquivo contém agora instruções claras, exemplos e comandos práticos para gerenciar configurações `gcloud`.  