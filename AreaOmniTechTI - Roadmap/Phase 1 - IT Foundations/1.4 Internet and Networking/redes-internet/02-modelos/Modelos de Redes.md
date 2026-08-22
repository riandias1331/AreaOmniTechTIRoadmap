# Modelos de Redes: OSI, TCP/IP e Outros (Explicação por Trás de Tudo)

Este arquivo explica **o que são os modelos OSI e TCP/IP**, **por que eles existem**, **por que outros modelos não são usados**, e **a história por trás de tudo isso**.

---

## 1. Por que modelos de rede existem?

Antes das redes modernas, cada fabricante criava seu **próprio padrão**. A IBM fazia de um jeito, a Xerox de outro, a AT&T de outro. Isso criava o problema chamado:

> **"Sistemas proprietários que não conversam entre si."**

Para resolver isso, era necessário criar uma **linguagem universal**, uma forma organizada de descrever como cada parte da comunicação funciona.

### Um modelo resolve três problemas:

1. **Organização** – separar funções (endereçamento, criptografia, roteamento...)
2. **Padronização** – diferente fabricantes podem criar hardware e software compatíveis
3. **Diagnóstico** – ajuda a entender e isolar problemas (ex.: "é camada 3")

---

## 2. OSI Model — o modelo teórico

Criado pela **ISO em 1984**, com 7 camadas. Foi projetado para ser **o padrão mundial definitivo**, mas demorou demais para ser implementado. Quando ficou pronto, as empresas **já estavam usando TCP/IP**.

Por isso, o OSI virou **referência para estudo**, não para implementação.

### OSI é importante por quê?

* Explica detalhadamente **funções separadas**
* Ajuda em **provas, certificações e entrevistas**
* É ótimo para **entender o que acontece por trás**

Mas ele **não roda na internet**.

---

## 3. TCP/IP — o modelo real que a internet usa

Criado pelo Departamento de Defesa dos EUA na década de 1970.

Ao contrário do OSI, ele não foi criado para ser perfeito — foi criado para:

* **funcionar na prática**
* **interligar redes militares e acadêmicas**
* sobreviver a ataques, falhas e quedas

O TCP/IP é mais simples, com 4 camadas:

1. Link
2. Internet
3. Transport
4. Application

Ele **não tenta separar tudo** como o OSI; apenas o necessário para que a internet funcione.

É o modelo usado por:

* toda a internet
* roteadores
* sistemas operacionais
* Wi-Fi / Ethernet
* provedores

---

## 4. Então só existem OSI e TCP/IP?

Na prática, **sim**. São os dois estudados e usados. Mas **existem outros modelos** que pouca gente fala:

### 4.1 DoD Model

* Predecessor do TCP/IP
* Base original da ARPANET

### 4.2 Cisco Three-Layer Model

* Modelo usado para organizar **arquitetura de redes corporativas** (não protocolos)
* Camadas: Access / Distribution / Core

### 4.3 Hybrid Models

* Modelos de empresas que misturam OSI e TCP/IP para documentação interna

### Por que não são falados?

* **Não viraram padrão global**
* **Não são usados para ensino básico**
* **Não definem protocolos**, só organização

O único modelo realmente usado pela internet é **TCP/IP**.

---

## 5. OSI vs TCP/IP — Filosofias diferentes

### OSI: Teórico

> "Vamos criar um padrão perfeito."
> Resultado: impossível de implementar integralmente.

### TCP/IP: Prático

> "Vamos fazer algo que funcione agora."

Por isso: **TCP/IP venceu**.

---

## 6. Bastidores: como a internet realmente funciona

Quando você manda dados:

* Aplicações (HTTP, SMTP, SSH) criam **dados**
* TCP/UDP criam **segmentos**
* IP cria **pacotes**
* Ethernet cria **quadros (frames)**
* A camada física envia **bits**

Esse fluxo existe **independentemente** do modelo OSI — o OSI só explica cada etapa.

O modelo TCP/IP **é** o que realmente implementa isso.

---

## 7. Por que o OSI tem mais camadas?

Porque ele tenta separar:

* criptografia (apresentação)
* compressão
* gerenciamento de sessões
* formato de dados

O TCP/IP coloca tudo isso dentro da **camada de aplicação** porque, na prática:

> Diferentes aplicações fazem essas funções de formas diferentes.

Exemplo:

* HTTPS faz criptografia com TLS
* Zoom usa compressão própria
* SSH cria sessões

Então **não vale a pena ter camadas separadas para isso**.

---

## 8. A verdade por trás: OSI e TCP/IP não competem

Eles **não disputam**. Eles **se complementam**:

* usamos **TCP/IP na prática**
* estudamos **OSI para entender melhor**

---

## 9. Outros modelos esquecidos da história

### Modelo SNA (IBM)

* utilizado em mainframes
* totalmente proprietário
* morreu por falta de padronização

### Modelo X.25

* usado em redes bancárias antigas
* muito lento

### AppleTalk

* antigo modelo da Apple
* morreu porque não escalava

### DECnet

* da Digital Equipment Corporation
* morreu com a ascensão do TCP/IP

Eles desapareceram porque **TCP/IP era aberto, simples, funcional e gratuito**.

---

## 10. O que você realmente precisa entender

1. **TCP/IP = realidade** → tudo hoje usa isso
2. **OSI = ferramenta mental** → explica de forma organizada
3. Só existem **dois modelos que importam**
4. Os outros modelos existem, mas **não venceram historicamente**
5. Você vai falar de OSI em entrevistas
6. Você vai usar TCP/IP na vida real

---

## 11. Recomendação de uso

Se seu objetivo é **estudar redes**, use OSI.

Se seu objetivo é **trabalhar com redes**, use TCP/IP.

---

