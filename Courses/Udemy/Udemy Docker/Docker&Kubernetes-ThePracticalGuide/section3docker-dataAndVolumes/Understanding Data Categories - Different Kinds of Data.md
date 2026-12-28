# Docker – Tipos de Dados e Persistência

Este material explica **os diferentes tipos de dados em aplicações Docker** e como eles são tratados durante o ciclo de vida de **imagens** e **containers**.

---

## 📦 Visão Geral

Para entender quais problemas precisamos resolver ao trabalhar com Docker, é fundamental identificar **que tipo de dado** estamos lidando. Em aplicações containerizadas, existem **três tipos principais de dados**:

1. Código da aplicação e ambiente
2. Dados temporários da aplicação
3. Dados permanentes da aplicação

Cada tipo é tratado de forma diferente pelo Docker.

---

## 🧱 1. Código da Aplicação e Ambiente (Read-only)

Este tipo de dado inclui:

* Código-fonte da aplicação
* Dependências (ex: `node_modules`, pacotes definidos no `package.json`)
* Ambiente configurado durante o build

### 🔹 Características

* É escrito **durante o build da imagem**
* Copiado para dentro da **imagem Docker** via `Dockerfile`
* Torna-se **imutável (read-only)** após o build

### 🔹 Importante

* Imagens Docker são **somente leitura**
* Não é possível alterar o código dentro de uma imagem já criada
* Para qualquer mudança, é necessário **rebuildar a imagem**

### 🔹 Por que isso é bom?

* O código da aplicação **não deve ser alterado em runtime**
* Garante consistência, segurança e previsibilidade

👉 Por isso, **o código e o ambiente pertencem à imagem**.

---

## ⏳ 2. Dados Temporários da Aplicação (Read-write, não persistentes)

São dados gerados **enquanto a aplicação está rodando**, por exemplo:

* Dados de formulários
* Informações mantidas em variáveis
* Arquivos temporários
* Cache

### 🔹 Características

* São **read-write**
* Podem ser armazenados em memória, arquivos ou banco temporário
* **Podem ser perdidos sem problema** quando o container para

### 🔹 Onde ficam?

* Armazenados na **camada de leitura e escrita do container**
* Não fazem parte da imagem
* Não ficam no sistema de arquivos local da máquina host

### 🔹 Como funciona internamente?

* O Docker adiciona uma **camada extra (read-write)** sobre a imagem
* Essa camada registra apenas as mudanças feitas pelo container
* O sistema de arquivos final é a soma:

  * Arquivos da imagem (read-only)
  * Alterações da camada do container

👉 Esses dados **existem apenas enquanto o container existe**.

---

## 🗄️ 3. Dados Permanentes da Aplicação (Read-write, persistentes)

São dados que **não podem ser perdidos**, como:

* Contas de usuários
* Dados de banco de dados
* Arquivos enviados por usuários
* Qualquer informação crítica da aplicação

### 🔹 Características

* São **read-write**
* Precisam persistir mesmo se o container:

  * parar
  * for removido
  * for recriado

### 🔹 Problema sem persistência

Se esses dados ficassem apenas no container:

* Toda vez que o container fosse recriado, os dados seriam perdidos
* Isso impediria atualizações da aplicação

### 🔹 Solução: Volumes

➡️ **Volumes Docker** permitem:

* Armazenar dados fora do ciclo de vida do container
* Manter dados mesmo após reinício ou recriação do container
* Separar claramente **código** de **dados**

👉 Dados permanentes são armazenados:

* **No container**, mas
* **Com ajuda de volumes**

---

## 📌 Resumo Rápido

| Tipo de dado      | Onde fica          | Persistência   | Escrita      |
| ----------------- | ------------------ | -------------- | ------------ |
| Código + ambiente | Imagem             | Permanente     | ❌ Read-only  |
| Dados temporários | Container          | ❌ Não persiste | ✅ Read-write |
| Dados permanentes | Container + Volume | ✅ Persiste     | ✅ Read-write |

---

## 🎯 Conclusão

* **Imagens** → código e ambiente (imutáveis)
* **Containers** → execução da aplicação
* **Volumes** → dados que não podem ser perdidos

Volumes são um dos **conceitos mais importantes do Docker** e fundamentais para qualquer aplicação real em produção.

➡️ Este módulo aprofunda exatamente esse conceito.
