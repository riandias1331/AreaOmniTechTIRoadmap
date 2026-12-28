# 📂 Hierarquia de Componentes do Google App Engine

Este guia detalha a estrutura organizacional do App Engine, essencial para entender como os recursos são distribuídos e gerenciados dentro do Google Cloud Platform (GCP).

---

## 🏗️ Estrutura Hierárquica

A hierarquia segue esta ordem: **Projeto > Aplicação > Serviço > Versão > Instância**.

### 1. Application (Aplicação)
O container de nível superior para tudo o que você cria no App Engine.
* **Regra Principal:** Você só pode criar **uma única aplicação por projeto**.
* **Função:** Ela funciona como o container pai que abriga todos os microserviços e configurações.

### 2. Service (Serviço)
Representa os componentes lógicos ou microserviços da sua aplicação.
* **Uso:** Ideal para separar o `frontend` do `backend` ou dividir uma aplicação em vários microserviços.
* **Múltiplos:** Uma aplicação pode conter diversos serviços.
* **Settings:** Cada serviço pode ter suas próprias configurações de escalonamento.
* **Nota Histórica:** Anteriormente, os serviços eram chamados de **Modules**.

### 3. Version (Versão)
Cada serviço pode ter várias versões rodando simultaneamente.
* **Conceito:** Uma versão é o conjunto de código + arquivos de configuração (ex: V1, V2, V3).
* **Vantagens:** * **Traffic Splitting:** Você pode dividir o tráfego entre versões (ex: 10% para V1 e 90% para V2).
    * **Rollback:** Facilidade para reverter para uma versão anterior caso a nova apresente erros.

### 4. Instance (Instância)
Onde o seu código realmente é executado.
* **Escalonamento:** Uma versão pode rodar em uma ou várias instâncias, dependendo da carga de tráfego.
* **Gerenciamento:** O App Engine cria e destrói instâncias automaticamente conforme a necessidade.

---

## 📊 Visualização de Fluxo

```text
[ Google Cloud Project ]
└── [ App Engine Application ] (1 por projeto)
    ├── [ Service: Frontend ]
    │   ├── Version: V1 (Instância 1, Instância 2)
    │   └── Version: V2 (Em espera/Rollback)
    └── [ Service: Backend ]
        └── Version: V1 (Instância 1)