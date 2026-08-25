# 🌐 2º Semestre – Superfaculdade AreaTIOmnitech: Redes de Computadores I

Este módulo aborda os fundamentos das redes de computadores, focando na organização em camadas pelos modelos **OSI** e **TCP/IP**, essenciais para o design e operação de infraestruturas globais.

---

## 🖥️ 1. Fundamentos e Arquitetura de Rede

### O que é a Internet?
Rede global que interconecta milhões de dispositivos e redes locais. Funciona como uma infraestrutura para troca de informações baseada em protocolos padronizados.

### Arquitetura Cliente-Servidor
* **Cliente:** Dispositivo ou software que solicita serviços (ex: navegador web, Outlook).
* **Servidor:** Computador que processa e responde às solicitações (ex: servidor do Google, servidor de e-mail).

### Estrutura da Rede
* **Rede de Acesso:** Conecta o usuário final à internet (LAN, DSL, Fibra Ótica, 4G/5G).
* **LAN (Local Area Network):** Rede de área limitada (casa/escritório) com alta velocidade.
* **DSL (Digital Subscriber Line):** Uso da linha telefônica para dados e voz simultâneos.
* **Núcleo da Rede (Network Core):** Centro da internet composto por roteadores de alta capacidade que direcionam o tráfego global.
* **ISP (Internet Service Provider):** Provedor que fornece o acesso ao usuário.
* **POP (Point of Presence):** Local físico de interconexão entre ISPs e o núcleo.



---

## 🏛️ 2. Modelos de Referência: OSI e TCP/IP

A divisão em camadas facilita o gerenciamento e o desenvolvimento, onde cada nível possui uma função específica.

### 2.1 Modelo OSI (7 Camadas - Teórico)
O modelo da ISO é a referência conceitual para o ensino e padronização.

1.  **Física:** Transmissão de bits brutos (cabos, Wi-Fi).
2.  **Enlace:** Endereçamento físico (MAC) e detecção de erros na mesma rede.
3.  **Rede:** Roteamento de pacotes entre redes diferentes (IP).
4.  **Transporte:** Comunicação fim-a-fim (TCP/UDP).
5.  **Sessão:** Controle de conexão entre aplicativos.
6.  **Apresentação:** Tradução, criptografia e compressão de dados.
7.  **Aplicação:** Interface direta com o usuário (HTTP, FTP).



### 2.2 Modelo TCP/IP (4 Camadas - Prático)
É o modelo implementado na internet real.

* **Acesso à Rede:** (OSI 1 e 2) - Hardware e drivers.
* **Internet:** (OSI 3) - Endereçamento lógico e rotas.
* **Transporte:** (OSI 4) - Confiabilidade e fluxo.
* **Aplicação:** (OSI 5, 6 e 7) - Serviços de rede para o usuário.

---

## ⚖️ 3. Comparação e Mapeamento

| Modelo OSI | Modelo TCP/IP | Protocolos Exemplo |
| :--- | :--- | :--- |
| **Aplicação / Apresentação / Sessão** | **Aplicação** | HTTP, SMTP, DNS, FTP |
| **Transporte** | **Transporte** | TCP, UDP |
| **Rede** | **Internet** | IP (IPv4/IPv6), ICMP |
| **Enlace / Física** | **Acesso à Rede** | Ethernet, Wi-Fi (802.11) |

[Image comparing OSI model and TCP/IP model layers side by side]

---

## 📜 4. Protocolos Principais

* **HTTP:** Transferência de páginas web.
* **DNS:** Traduz nomes (www.google.com) em IPs.
* **TCP:** Protocolo de transporte confiável (garante a entrega).
* **UDP:** Protocolo de transporte rápido (sem garantia de entrega, usado em streaming).
* **IP:** Responsável pelo endereçamento e rota dos pacotes.

---

## 📝 Exercícios de Fixação

### Práticos
1.  **Cenário:** Envio de e-mail via SMTP.
    * *Camada OSI:* 7 (Aplicação).
    * *Camada TCP/IP:* Aplicação.
2.  **Cenário:** Roteamento entre redes diferentes.
    * *Camada Responsável:* Rede (OSI) / Internet (TCP/IP).
3.  **Cenário:** Uso do protocolo TCP.
    * *Função:* Garantir que os dados cheguem na ordem correta e sem perdas através de retransmissão.

### Teóricos
1.  **Diferença OSI vs TCP/IP:** O OSI é um modelo teórico de 7 camadas; o TCP/IP é o modelo prático de 4 camadas usado na internet.
2.  **Importância da Camada Física:** É o meio por onde os sinais elétricos ou ópticos viajam. Sem ela, não há conexão. Ex: Cabo de par trançado (UTP).
3.  **Confiabilidade do TCP:** Através de *handshakes* e confirmações de recebimento (ACKs).

---
**Dica para VS Code:** Use `Ctrl + Shift + V` para abrir o Preview do Markdown e visualizar os diagramas sugeridos.



---

🔹 Redes de Computadores I: Modelos OSI e TCP/IP

Redes de computadores permitem a comunicação e compartilhamento de dados entre dispositivos. Os modelos OSI (Open Systems Interconnection) e TCP/IP (Transmission Control Protocol/Internet Protocol) organizam as funções de rede em camadas, facilitando o design, implementação e operação de redes. Esta seção apresenta as camadas, suas funções, diferenças e aplicações, com exercícios para reforçar o aprendizado.


Redes e computadores
. O que é a Internet?
Internet: Rede global que interconecta milhões de dispositivos e redes locais. É uma infraestrutura que permite a troca de informações entre computadores e outros dispositivos ao redor do mundo.
Baseada em uma série de protocolos e tecnologias que facilitam a comunicação de dados.

. Arquitetura Cliente-Servidor
Cliente: Dispositivo ou software que solicita serviços ou recursos, como navegação na web, e-mails ou downloads.
Servidor: Computador ou software que processa e responde às solicitações dos clientes, oferecendo recursos como páginas web, arquivos ou dados.
. Tipos de Rede
Rede de Acesso
Rede de Acesso: Conecta dispositivos individuais à internet, sendo a camada mais próxima do usuário final.
Exemplos: Redes LAN, DSL, fibra ótica e redes móveis (4G, 5G).
LAN (Local Area Network)
LAN (Rede Local): Rede de área limitada, como uma casa ou escritório, que permite a comunicação de dispositivos próximos entre si.
Oferece altas taxas de transferência de dados em curtas distâncias.
DSL (Digital Subscriber Line)
DSL: Tecnologia de comunicação que usa linhas telefônicas para fornecer acesso à internet de alta velocidade.
Divide a linha telefônica em canais de voz e dados para possibilitar uso simultâneo de telefone e internet.
Núcleo da Rede
Núcleo da Rede: "Centro" da internet onde grandes volumes de dados são roteados entre diferentes redes e provedores de serviços.
Constituído por roteadores de alta capacidade e interconexões rápidas para direcionar dados entre ISPs e redes de longa distância.

.ISPs e POPs
ISP (Internet Service Provider)
ISP (Provedor de Serviços de Internet): Empresa que fornece acesso à internet aos usuários. ISPs interligam redes de acesso ao núcleo da rede, permitindo que dados sejam enviados e recebidos pela internet.
POP (Point of Presence)
POP (Ponto de Presença): Local físico onde os ISPs conectam suas redes para acesso à internet. Funciona como ponto de interconexão entre as redes locais e o núcleo da internet.

.Arquitetura em Camadas
Arquitetura em Camadas: Estrutura que divide a comunicação de rede em várias camadas, facilitando o desenvolvimento e gerenciamento de redes. Cada camada realiza uma função específica e se comunica com as camadas adjacentes.
Principais Camadas:
Camada de Aplicação: Fornece serviços de rede para aplicativos (ex: HTTP, SMTP).
Camada de Transporte: Garante a transmissão confiável de dados entre sistemas (ex: TCP, UDP).
Camada de Rede: Define a melhor rota para os dados (ex: IP).
Camada de Enlace: Trata a transferência de dados entre dispositivos na mesma rede (ex: Ethernet).
Camada Física: Envolve o hardware e a transmissão real de dados através de cabos, ondas de rádio, etc.

.Protocolos de Rede
Protocolo: Conjunto de regras e padrões que define como os dados são transmitidos entre dispositivos na rede.
Principais Protocolos:
HTTP (Hypertext Transfer Protocol): Protocolo de comunicação para a web, que permite a transferência de páginas e dados entre cliente e servidor.
FTP (File Transfer Protocol): Protocolo para transferência de arquivos entre sistemas.
SMTP (Simple Mail Transfer Protocol): Protocolo para envio de e-mails.
TCP/IP (Transmission Control Protocol/Internet Protocol): Conjunto de protocolos que estrutura a comunicação na internet, sendo o "coração" das redes IP.
TCP: Garante a entrega confiável de pacotes.
IP: Define o endereço e a rota dos pacotes na rede.
DNS (Domain Name System): Sistema que traduz nomes de domínio (ex: www.exemplo.com) para endereços IP.







1. Modelo OSI



Definição: Modelo conceitual da ISO com 7 camadas, descrevendo as funções de uma rede desde o hardware até a aplicação.



Camadas e Funções:



:Camada 1 – Física: Transmissão de bits brutos por meio físico (ex.: cabos, fibra óptica). Ex.: Ethernet, Wi-Fi.



:Camada 2 – Enlace: Comunicação entre dispositivos na mesma rede, com endereçamento MAC. Ex.: switches, bridges.



:Camada 3 – Rede: Roteamento de pacotes entre redes diferentes, usando endereços IP. Ex.: roteadores, protocolo IP.



:Camada 4 – Transporte: Comunicação fim-a-fim, garantindo entrega confiável ou não. Ex.: TCP, UDP.



:Camada 5 – Sessão: Gerencia sessões entre aplicativos, controlando conexões. Ex.: NetBIOS, RPC.



:Camada 6 – Apresentação: Traduz dados (ex.: criptografia, compressão) para o formato correto. Ex.: SSL/TLS, JPEG.



:Camada 7 – Aplicação: Interface com o usuário, fornecendo serviços de rede. Ex.: HTTP, FTP, DNS.



Aplicações: Modelo teórico usado para padronizar e ensinar redes.

2. Modelo TCP/IP


Definição: Modelo prático com 4 camadas, amplamente usado na Internet e em redes modernas.

Camadas e Funções:

    :Camada de Acesso à Rede: Combina funções das camadas Física e Enlace do OSI. Ex.: Ethernet, Wi-Fi, PPP.



    :Camada de Internet: Roteamento de pacotes entre redes, usando endereços IP. Ex.: IP, ICMP.



    :Camada de Transporte: Comunicação fim-a-fim, com controle de fluxo e confiabilidade. Ex.: TCP, UDP.



    :Camada de Aplicação: Combina funções das camadas Sessão, Apresentação e Aplicação do OSI. Ex.: HTTP, FTP, SMTP.

Aplicações: Base da Internet, redes locais e comunicação moderna.

3. Comparação OSI vs. TCP/IP





Estrutura: OSI (7 camadas, teórico) vs. TCP/IP (4 camadas, prático).



Uso: OSI é referência educacional; TCP/IP é implementado em redes reais.



Mapeamento:



OSI Física/Enlace → TCP/IP Acesso à Rede.

OSI Rede → TCP/IP Internet.



OSI Transporte → TCP/IP Transporte.



OSI Sessão/Apresentação/Aplicação → TCP/IP Aplicação.



Exemplo Prático:





Ao acessar um site:





OSI: Camada 7 (HTTP), Camada 4 (TCP), Camada 3 (IP), Camada 1 (Wi-Fi).



TCP/IP: Aplicação (HTTP), Transporte (TCP), Internet (IP), Acesso à Rede (Wi-Fi).

4. Protocolos e Exemplos

Camada Física: Ethernet, USB, Wi-Fi (IEEE 802.11).
Camada Enlace: MAC, ARP.
Camada Rede/Internet: IP (IPv4, IPv6), ICMP.
Camada Transporte: TCP (confiável, com controle), UDP (rápido, sem controle).
Camada Aplicação: HTTP (web), FTP (arquivos), DNS (resolução de nomes), SMTP (e-mail).

Mini Exercícios Práticos
Identifique a camada OSI e TCP/IP usada ao enviar um e-mail via SMTP.
Mapeie o protocolo DNS às camadas OSI e TCP/IP.
Explique qual camada OSI é responsável por rotear pacotes entre duas redes diferentes.
Associe o protocolo TCP a uma camada OSI e TCP/IP e descreva sua função.

Mini Exercícios Teóricos


Qual é a principal diferença entre o modelo OSI e o modelo TCP/IP em termos de estrutura e uso?
Por que a camada Física é essencial em qualquer rede? Dê um exemplo de dispositivo associado.
Como a camada de Transporte (ex.: TCP) garante entrega confiável de dados?
Em que cenário a camada de Aplicação do TCP/IP interage diretamente com o usuário? Cite um protocolo.

✅ Respostas dos Exercícios Práticos


E-mail via SMTP:


OSI: Camada 7 (Aplicação).

TCP/IP: Camada de Aplicação.
Protocolo DNS:

OSI: Camada 7 (Aplicação).

TCP/IP: Camada de Aplicação.

Roteamento de Pacotes:


OSI: Camada 3 (Rede).

TCP/IP: Camada de Internet.

Protocolo TCP:

OSI: Camada 4 (Transporte).

TCP/IP: Camada de Transporte.

Função: Garante entrega confiável, controlando ordem e retransmissão de pacotes.




##
