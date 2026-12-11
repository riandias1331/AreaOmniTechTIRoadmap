# 🌐 Modelo TCP/IP — Guia Completo

O modelo TCP/IP é o padrão **real** usado na internet. Ele é mais simples que o OSI, com **4 camadas**, e descreve como os dados realmente trafegam pelas redes modernas.

---

## 📋 Visão Geral Rápida

```
┌───────────────────────────────┐
│ 4. Application (Aplicação)    │  HTTP, DNS, SSH, SMTP
├───────────────────────────────┤
│ 3. Transport (Transporte)     │  TCP, UDP
├───────────────────────────────┤
│ 2. Internet (Rede)            │  IP, ICMP, ARP
├───────────────────────────────┤
│ 1. Network Interface (Link)   │  Ethernet, WiFi, cabos
└───────────────────────────────┘
```

**Mnemônico:** "A Tartaruga Inteira Nada" 😄 (Aplicação → Transporte → Internet → Rede física)

---

# 🟦 Camada 4 — Application (Aplicação)

### O que é?

Reúne as funções das camadas 5, 6 e 7 do modelo OSI.

É onde vivem **protocolos usados diretamente pelas aplicações**.

### Funções

* Comunicação entre apps e rede
* Formatação, criptografia, sessão (tudo junto)
* Serviços de rede para usuário final

### Protocolos principais

| Protocolo    | Porta     | Descrição              |
| ------------ | --------- | ---------------------- |
| HTTP / HTTPS | 80 / 443  | Web                    |
| DNS          | 53        | Resolução de nomes     |
| FTP / SFTP   | 21 / 22   | Arquivos               |
| SMTP         | 25        | Envio de email         |
| IMAP / POP3  | 143 / 110 | Email                  |
| SSH          | 22        | Acesso remoto seguro   |
| Telnet       | 23        | Acesso remoto inseguro |
| DHCP         | 67, 68    | Distribuição de IP     |

### Exemplos práticos

```
- Abrir um site (HTTP/HTTPS)
- Consultar DNS (quando digita um domínio)
- Enviar email (SMTP)
- Clonar repositório via SSH
```

---

# 🟩 Camada 3 — Transport (Transporte)

### O que é?

Fornece **comunicação entre processos**, garantindo (ou não) a confiabilidade.

### Protocolos principais

#### **TCP** — Transmission Control Protocol

* Confiável, ordenado
* Três vias (3-way handshake)
* Controle de fluxo e congestionamento
* Perfeito para apps críticas

**Usos:** HTTPS, SSH, Email, APIs.

#### **UDP** — User Datagram Protocol

* Rápido, sem garantia de entrega
* Ideal para tempo real

**Usos:** Jogos online, streaming, VoIP, DNS.

### PDU

* **TCP → Segment**
* **UDP → Datagram**

---

# 🟥 Camada 2 — Internet

### O que é?

Trata do **roteamento de pacotes** entre redes.

### Protocolos principais

| Protocolo          | Função                           |
| ------------------ | -------------------------------- |
| **IP (IPv4/IPv6)** | Endereçamento e roteamento       |
| **ICMP**           | Echo/ping, mensagens de controle |
| **ARP**            | Descobre MAC a partir do IP      |
| **NAT**            | Tradução de endereços            |

### Funções

* Roteamento
* Endereçamento lógico
* Fragmentação
* Encaminhamento de pacotes

### PDU

* **Packet**

---

# 🟧 Camada 1 — Network Interface (ou Link)

### O que é?

Reúne as camadas 1 e 2 do OSI.

Lida com transmissão física e local.

### Protocolos e tecnologias

| Tecnologia    | Função             |
| ------------- | ------------------ |
| Ethernet      | Rede cabeada       |
| WiFi (802.11) | Rede sem fio       |
| ARP           | Conversão IP → MAC |
| PPP           | Point-to-Point     |

### Funções

* Acesso ao meio (WiFi, Ethernet)
* Endereçamento MAC
* Transmissão física de dados
* Detecção de erro (CRC)

### PDU

* **Frame**
* **Bits**

---

# 🔄 Comparação OSI vs TCP/IP

| OSI             | TCP/IP               |
| --------------- | -------------------- |
| 7. Application  | 4. Application       |
| 6. Presentation | 4. Application       |
| 5. Session      | 4. Application       |
| 4. Transport    | 3. Transport         |
| 3. Network      | 2. Internet          |
| 2. Data Link    | 1. Network Interface |
| 1. Physical     | 1. Network Interface |

---

# 🚀 Exemplo de fluxo real — Acessando `google.com`

```
Aplicação (HTTP)
↓
Transporte (TCP porta 443)
↓
Internet (IP → encontra rota)
↓
Network Interface (Ethernet/WiFi → envia frames)
```

---

# 🧪 Testes por camada

| Camada            | Ferramenta         |
| ----------------- | ------------------ |
| Application       | curl, dig, browser |
| Transport         | netstat, ss        |
| Internet          | ping, traceroute   |
| Network Interface | ip link, ifconfig  |

---

# 📚 Resumo

```
4. Application — Protocolos visíveis (HTTP, DNS, SSH)
3. Transport — TCP/UDP
2. Internet — IP, ICMP, ARP
1. Network Interface — Ethernet, WiFi, cabos
```

---
