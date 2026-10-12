# 🌐 Modelo OSI — Guia Completo

O modelo OSI (Open Systems Interconnection) é um framework teórico que descreve como dados são transmitidos em redes. Com 7 camadas, ele organiza a comunicação de rede de forma estruturada.

---

## 📋 Visão Geral Rápida

```
┌─────────────────────────────────────┐
│ 7. Application (Aplicação)          │  Software
│ 6. Presentation (Apresentação)      │  Software
│ 5. Session (Sessão)                 │  Software
├─────────────────────────────────────┤
│ 4. Transport (Transporte)           │  Hybrid
├─────────────────────────────────────┤
│ 3. Network (Rede)                   │  Hardware
│ 2. Data Link (Enlace de Dados)      │  Hardware
│ 1. Physical (Física)                │  Hardware
└─────────────────────────────────────┘
```

**Mnemônico:** "All People Seem To Need Data Processing"

---

## 🔝 Camada 7 — Application (Aplicação)

### O que é?
A camada mais alta do modelo OSI. Interface direta com o usuário e aplicações.

### Funções
- Interface entre usuário e rede
- Fornecimento de serviços de rede
- Autenticação e autorização
- Gerenciamento de recursos remotos

### Protocolos principais
| Protocolo | Porta | Função |
|---|---|---|
| HTTP/HTTPS | 80/443 | Web browsing |
| FTP/SFTP | 21/22 | File transfer |
| SMTP | 25, 587 | Send email |
| POP3 | 110 | Receive email |
| IMAP | 143 | Email access |
| DNS | 53 | Domain resolution |
| SSH | 22 | Secure remote access |
| Telnet | 23 | Remote access (inseguro) |
| DHCP | 67, 68 | IP assignment |
| SNMP | 161 | Network monitoring |
| NTP | 123 | Time synchronization |

### Exemplos práticos
```
Quando você:
- Abre Chrome e acessa google.com (HTTP)
- Envia um email (SMTP)
- Faz download de arquivo via FTP
- Usa SSH para conectar em servidor
- Ping em um computador (DNS)
```

### PDU (Protocol Data Unit)
- **Data** ou **Message**

---

## 📊 Camada 6 — Presentation (Apresentação)

### O que é?
Transforma dados em formato legível para a camada de aplicação. "Tradutor" de dados.

### Funções
- **Criptografia/Descriptografia** — Proteger dados
- **Compressão** — Reduzir tamanho
- **Translação de caracteres** — ASCII, UTF-8
- **Formatação** — Preparar para exibição

### Protocolos principais
| Protocolo | Função |
|---|---|
| SSL/TLS | Criptografia (HTTPS) |
| JPEG, PNG, GIF | Compressão de imagens |
| MPEG, MP4 | Compressão de vídeo |
| ZIP, RAR | Compressão de arquivos |
| ASCII, EBCDIC | Codificação de caracteres |

### Exemplos práticos
```
- HTTPS criptografa dados entre você e servidor
- Arquivo .zip é comprimido
- Imagem .jpg é comprimida
- PDF é formatado para visualização
```

### PDU
- **Data**

---

## 🔗 Camada 5 — Session (Sessão)

### O que é?
Gerencia as conversas (sessões) entre computadores.

### Funções
- **Estabelecer** sessão
- **Manter** sessão ativa
- **Encerrar** sessão gracefully
- **Sincronizar** fluxo de dados
- **Recuperar** de falhas

### Protocolos principais
| Protocolo | Função |
|---|---|
| NetBIOS | Network Basic I/O System |
| RPC | Remote Procedure Call |
| PPTP | Point-to-Point Tunneling |
| iSCSI | Internet SCSI |
| RTCP | Real-Time Control Protocol |

### Exemplos práticos
```
- Você faz login no YouTube
  → Camada 5 estabelece sessão
  
- Você vê vídeo por 1 hora
  → Camada 5 mantém sessão viva
  
- Você faz logout
  → Camada 5 encerra sessão
```

### PDU
- **Data**

---

## 🚀 Camada 4 — Transport (Transporte)

### O que é?
Gerencia comunicação entre processos. Escolhe como os dados serão entregues: confiável ou rápido?

### Funções
- Selecionar protocolo (TCP vs UDP)
- Controle de fluxo (não enviar mais rápido que outro lado consegue receber)
- Controle de erro (detectar/corrigir erros)
- Multiplexing (múltiplos processos na mesma conexão)
- Numeração de portas

### Protocolos principais

#### TCP (Transmission Control Protocol)
- **Confiável** — Garante entrega
- **Ordenado** — Dados chegam na ordem certa
- **Lento** — Overhead de confirmação
- **Orientado à conexão** — Estabelece conexão antes

```
Uso: HTTP, FTP, SMTP, SSH, Email, Banco de dados
```

#### UDP (User Datagram Protocol)
- **Rápido** — Sem confirmação
- **Sem garantia** — Pode perder pacotes
- **Overhead baixo** — Mais eficiente
- **Sem conexão** — Envia direto

```
Uso: DNS, VoIP, Video streaming, Online games, Streaming
```

#### SCTP, DCCP
- Alternativas especializadas

### Exemplos práticos
```
TCP:
- Você envia arquivo por FTP
  → Precisa garantir que chegou 100%

UDP:
- Você faz videochamada
  → Perder 1 frame não é problema
  → Velocidade é mais importante
```

### PDU
- **Segment** (TCP)
- **Datagram** (UDP)

### Ports (Portas)
```
Well-known: 0-1023
├── 20, 21 → FTP
├── 22 → SSH
├── 25 → SMTP
├── 53 → DNS
├── 80 → HTTP
└── 443 → HTTPS

Registered: 1024-49151
└── Aplicações customizadas

Dynamic: 49152-65535
└── Portas temporárias
```

---

## 🗺️ Camada 3 — Network (Rede)

### O que é?
Roteia pacotes entre redes diferentes usando endereços IP.

### Funções
- **Roteamento** — Encontrar melhor caminho
- **Endereçamento lógico** — IP address
- **Encaminhamento de pacotes** — Passar adiante
- **Controle de congestionamento** — Evitar sobrecarga
- **Fragmentação** — Dividir pacotes grandes

### Protocolos principais
| Protocolo | Função |
|---|---|
| IP (IPv4) | Endereçamento 32-bit |
| IP (IPv6) | Endereçamento 128-bit |
| ICMP | Echo/Ping |
| IGMP | Multicast |
| IPsec | IP encryption |
| GRE | Generic Routing Encapsulation |

### IPv4 vs IPv6
```
IPv4:
├── 32 bits: 192.168.1.1
├── ~4.3 bilhões endereços
└── Ainda em uso (com NAT)

IPv6:
├── 128 bits: 2001:0db8:85a3::8a2e:0370:7334
├── 340 undecilhões de endereços
└── Futuro da internet
```

### Roteamento
```
Seu PC (192.168.1.100)
        ↓
        Router (192.168.1.1)
        ↓
        Internet
        ↓
        Router remoto
        ↓
        Servidor destino
```

### Exemplos práticos
```
- Você envia email para alguém em outro país
  → Router analisa IP destino
  → Escolhe melhor caminho
  → Pacote viaja pela internet
  
- Você faz ping (ICMP)
  → Testa conectividade
  → Mede latência
```

### PDU
- **Packet** (Pacote com IP header)

---

## 🔀 Camada 2 — Data Link (Enlace de Dados)

### O que é?
Transforma pacotes IP em frames para transmissão no enlace local. Trabalha com endereços MAC.

### Funções
- **Endereçamento físico** — MAC address
- **Formatação de frames** — Adiciona headers/trailers
- **Detecção de erro** — CRC (Cyclic Redundancy Check)
- **Controle de fluxo** — Não sobrecarregar receptor
- **Controle de acesso** — Decidir quem usa o meio

### Protocolos principais
| Protocolo | Função |
|---|---|
| Ethernet | Wired networks (LAN) |
| WiFi (802.11) | Wireless networks |
| PPP | Point-to-Point Protocol |
| Frame Relay | WAN |
| HDLC | High-Level Data Link Control |
| ARP | IP to MAC resolution |

### MAC Address
```
Format: 48 bits (6 bytes)
Exemplo: 00:1A:2B:3C:4D:5E

├── OUI (Organizationally Unique Identifier): 00:1A:2B
│   └── Identifica fabricante (Cisco, Apple, etc)
│
└── Host ID: 3C:4D:5E
    └── Identifica dispositivo específico

Escopo: Local (LAN) apenas
```

### Frame Ethernet
```
┌────────────────────────────────────────┐
│ Destination MAC (6 bytes)              │
├────────────────────────────────────────┤
│ Source MAC (6 bytes)                   │
├────────────────────────────────────────┤
│ EtherType (2 bytes) — IPv4, IPv6, ARP  │
├────────────────────────────────────────┤
│ Payload (IP Packet)                    │
├────────────────────────────────────────┤
│ CRC (4 bytes) — Error detection        │
└────────────────────────────────────────┘
```

### Sub-camadas
```
Data Link Layer
├── LLC (Logical Link Control) — Controla fluxo
└── MAC (Media Access Control) — Controla acesso ao meio
```

### Exemplos práticos
```
- Seu PC e impressora na mesma rede
  → Cada um tem MAC diferente
  → Camada 2 usa ARP para encontrar MAC
  → Comunica direto (sem router)
  
- Switch de rede
  → Funciona na camada 2
  → Aprende MAC addresses
  → Encaminha frames corretos
```

### PDU
- **Frame** (com MAC header)

---

## ⚡ Camada 1 — Physical (Física)

### O que é?
A camada mais baixa. Transmite bits (0s e 1s) pelo meio físico.

### Funções
- **Transmissão de bits** — Converter dados em sinais
- **Especificações de cabo** — Tipo, impedância
- **Voltagem** — Níveis elétricos para 0 e 1
- **Taxa de transmissão** — Bits por segundo
- **Conectores** — RJ45, coaxial, fibra

### Tecnologias principais
| Tecnologia | Velocidade | Meio |
|---|---|---|
| Ethernet (Cat5e) | 1 Gbps | Cobre |
| Ethernet (Cat6/Cat6a) | 10 Gbps | Cobre |
| Fiber Optic | 100+ Gbps | Fibra óptica |
| WiFi 6 (802.11ax) | 9.6 Gbps | Onda de rádio |
| USB 3.1 | 10 Gbps | Cobre |

### Componentes físicos
```
- Cabos (Cat5e, Cat6, Fibra)
- Conectores (RJ45, SC, ST)
- Hubs (repeaters)
- Transceivers
- Modems
- Cartão de rede (NIC)
```

### Exemplos práticos
```
- Você conecta cabo Ethernet no PC
  → Camada 1 detecta cabo
  → Inicia comunicação eletromagnética
  
- WiFi
  → Camada 1 usa ondas de rádio
  → Modula dados em frequência 2.4 GHz / 5 GHz
  
- Fibra óptica
  → Camada 1 usa luz/fótons
  → Transmite através de fibra
```

### PDU
- **Bits** (0s e 1s)

---

## 🔄 Fluxo de Dados — Exemplo Real

### Cenário: Enviar email via SMTP

#### Enviando (Top-down)
```
Camada 7 (Application)
├── Usuário clica "Send"
├── Email client prepara mensagem
└── Dados: "Olá, como vai?"

        ↓

Camada 6 (Presentation)
├── Criptografa email (TLS)
├── Codifica caracteres (UTF-8)
└── Dados: [encrypted content]

        ↓

Camada 5 (Session)
├── Estabelece sessão SMTP
├── Negocia credenciais
└── Sessão ID: ABC123

        ↓

Camada 4 (Transport)
├── Escolhe TCP (confiável)
├── Adiciona porta: 587
├── Cria header TCP
└── Segment: [TCP Header] + [dados]

        ↓

Camada 3 (Network)
├── Adiciona IP origem: 192.168.1.100
├── Adiciona IP destino: 8.8.8.8
├── Escolhe rota
└── Packet: [IP Header] + [Segment]

        ↓

Camada 2 (Data Link)
├── Descobrir MAC do gateway (ARP)
├── Adiciona MAC origem
├── Adiciona MAC destino
├── Calcula CRC
└── Frame: [MAC Header] + [Packet] + [CRC]

        ↓

Camada 1 (Physical)
├── Converter frame em sinais elétricos
├── Enviar pelo cabo Ethernet
└── Bits: 01010110...
```

#### Recebendo (Bottom-up)
```
Camada 1 (Physical)
├── Receber sinais elétricos
└── Converter para bits: 01010110...

        ↓

Camada 2 (Data Link)
├── Desempacotar frame
├── Validar CRC
├── Remover MAC header
└── Passar para camada 3

        ↓

Camada 3 (Network)
├── Verificar IP destino
├── Se for para mim, remover IP header
├── Redirecionar para porta 587
└── Passar para camada 4

        ↓

Camada 4 (Transport)
├── Verificar TCP checksum
├── Confirmação de recepção
├── Remover TCP header
└── Passar para porta 587 (SMTP)

        ↓

Camada 5 (Session)
├── Validar sessão SMTP
├── Manter conexão viva
└── Passar para camada 6

        ↓

Camada 6 (Presentation)
├── Descriptografar (TLS)
├── Decodificar (UTF-8)
└── "Olá, como vai?"

        ↓

Camada 7 (Application)
├── SMTP recebe mensagem
├── Armazena no servidor
└── Notifica: Email entregue!
```

---

## 📊 Problemas em Cada Camada

### Camada 7 — Application
- Erro de autenticação
- Acesso não autorizado
- Mal funcionamento da aplicação

### Camada 6 — Presentation
- Dados corrompidos
- Codec não suportado
- Criptografia quebrada

### Camada 5 — Session
- Sessão expirou
- Sincronização perdida
- Reconexão necessária

### Camada 4 — Transport
- Porta bloqueada
- Timeout de conexão
- Perda de pacotes (UDP)

### Camada 3 — Network
- Rota não encontrada
- IP não roteável
- Congestionamento

### Camada 2 — Data Link
- MAC não encontrado
- Frame corrompido
- Colisão no Ethernet

### Camada 1 — Physical
- Cabo desconectado
- Interference em WiFi
- Sinal fraco

---

## 🛠️ Ferramentas para Testar Cada Camada

| Camada | Ferramenta | Comando |
|---|---|---|
| 7 | Browser | `curl https://google.com` |
| 6 | Openssl | `openssl s_client -connect site.com:443` |
| 5 | Netstat | `netstat -an` |
| 4 | Netstat | `netstat -tlnp` |
| 3 | Ping | `ping 8.8.8.8` |
| 2 | ARP | `arp -a` |
| 1 | Ifconfig | `ifconfig` ou `ip link show` |

---

## 🧠 Quick Reference

```
┌─ 7. Application ─ O que você vê (HTTP, DNS, SSH)
├─ 6. Presentation ─ Formatação (criptografia, compressão)
├─ 5. Session ─ Sessão mantida (login, logout)
├─ 4. Transport ─ Como vai chegar (TCP vs UDP)
├─ 3. Network ─ Roteamento (IP addresses)
├─ 2. Data Link ─ Local network (MAC addresses)
└─ 1. Physical ─ Cabos e sinais (bits)
```

---

## 📚 Resumo Consolidado

| Camada | Nome | PDU | Equipamentos | Protocolos |
|---|---|---|---|---|
| 7 | Application | Data | N/A | HTTP, FTP, DNS, SSH |
| 6 | Presentation | Data | N/A | SSL/TLS, ZIP |
| 5 | Session | Data | N/A | RPC, NetBIOS |
| 4 | Transport | Segment/Datagram | Firewall | TCP, UDP |
| 3 | Network | Packet | Router | IP, ICMP |
| 2 | Data Link | Frame | Switch | Ethernet, WiFi |
| 1 | Physical | Bits | Hub, Cable | Copper, Fiber |

---

## 🎯 Próximos Passos

1. Entenda TCP/IP model (4 camadas, prático)
2. Aprenda sobre Wireshark (analisar pacotes)
3. Pratique com `ping`, `tracert`, `netstat`
4. Estude subnetting e CIDR
5. Configure um roteador/switch básico
