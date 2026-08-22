# IP — Internet Protocol (Guia Completo)

Resumo: IP é o protocolo de camada de rede responsável por endereçamento lógico e encaminhamento de pacotes entre redes. Cobre IPv4 e IPv6, fragmentação, roteamento, NAT e serviços auxiliares (ARP, ICMP, DHCP).

---


- O que é: IP (Internet Protocol) é o protocolo da camada de rede responsável por endereçamento lógico e encaminhamento de pacotes entre redes (hop‑by‑hop).  
- Versões: IPv4 (32‑bit, dotted decimal) e IPv6 (128‑bit, hex, :: para compressão).  
- Endereços: unicast, multicast, broadcast (IPv4) — ranges privados IPv4: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16; IPv6 tem link‑local (fe80::/10) e unique local (fc00::/7).  
- Máscara/CIDR: define o prefixo de rede (/24, /64 etc.); determina número de hosts por sub‑rede.  
- Encapsulamento: transporte (TCP/UDP) → IP (pacote) → enlace (frame) → físico (bits).  
- ARP: resolve IP → MAC em LAN (IPv4); `ip neigh` / `arp -a`.  
- ICMP: mensagens de controle/erro (ping, time‑exceeded); usado para diagnóstico.  
- Fragmentação: IPv4 pode fragmentar em roteadores; IPv6 só fragmenta na origem (PMTUD recomendado).  
- Roteamento: tabelas e protocolos (OSPF, BGP, RIP) escolhem próximo salto via longest‑prefix match.  
- NAT/DHCP: NAT traduz endereços privados ↔ públicos; DHCP atribui IPs dinamicamente com lease.  
- Segurança/Boas práticas: filtros anti‑spoofing, limitar ICMP, usar IPsec, registrar endereçamento (IPAM) e monitorar com IDS/NetFlow/Wireshark.  
- Comandos úteis: `ip addr`, `ip route`, `ping`, `traceroute`, `tcpdump`, `nmap`.

Resumo: IP fornece o endereçamento e encaminhamento básicos da internet; IPv6 resolve escassez de endereços e simplifica alguns mecanismos, mas conceitos como roteamento, NAT, ARP e ICMP permanecem centrais ao operar redes.

## 1. O que é IP
- Função: endereçar pacotes e encaminhá‑los entre redes (hop‑by‑hop).
- Camada OSI: 3 (Network).
- Dois sabores: IPv4 (mais usado) e IPv6 (substituto, maior espaço de endereçamento).

---

## 2. Estrutura do pacote IP

### IPv4 (resumo do header)
Campos principais:
- Version (4)
- IHL (header length)
- Type of Service / DSCP
- Total Length
- Identification
- Flags (DF/ MF)
- Fragment Offset
- TTL
- Protocol (TCP/UDP/ICMP)
- Header Checksum
- Source IP (32‑bit)
- Destination IP (32‑bit)
- Options (opcional)

Exemplo visual:
- Header típico: 20 bytes (sem opções)
- Payload: TCP/UDP/ICMP data

### IPv6 (resumo)
- Version (6)
- Traffic Class, Flow Label
- Payload Length
- Next Header (equivalente a Protocol)
- Hop Limit (equiv. TTL)
- Source IP (128‑bit)
- Destination IP (128‑bit)
- Extensões opcionais (routing, fragment, auth)

IPv6 simplifica cabeçalho base e desloca funcionalidades para headers de extensão.

---

## 3. Endereçamento IPv4

### Formato
- 32 bits, apresentado em dotted decimal: a.b.c.d

### Tipos
- Unicast, Broadcast (ex.: 255.255.255.255), Multicast (224.0.0.0/4)
- Endereços privados (RFC1918):
  - 10.0.0.0/8
  - 172.16.0.0/12
  - 192.168.0.0/16

### Máscara e CIDR
- Máscara: 255.255.255.0 = /24
- Notação CIDR: 192.168.1.0/24

Exemplo de sub‑rede /26:
- /26 → máscara 255.255.255.192 → 64 endereços → hosts úteis: 62
- Redes em 192.168.1.0/24: 192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26, 192.168.1.192/26

### Broadcast e Network
- Network address: primeiro endereço (todos bits host = 0)
- Broadcast: último endereço (todos bits host = 1)

---

## 4. Endereçamento IPv6

### Formato
- 128 bits, hex, grupos de 16 bits: 2001:0db8:85a3:0000:0000:8a2e:0370:7334
- Compactação: zeros consecutivos → ::

### Tipos
- Global Unicast (routable)
- Link‑local (fe80::/10) — obrigatório em cada interface
- Unique Local (fc00::/7) — similar a RFC1918
- Multicast (ff00::/8)
- Anycast (compartilhado entre nós)

### Subnetting
- Prefixos típicos: /64 para redes LAN (recomendado)
- Autoconfiguração SLAAC (Stateless Address Autoconfiguration)

---

## 5. ARP (Address Resolution Protocol)
- Mapeia IP → MAC na LAN (IPv4).
- Cache ARP evita broadcast contínuo.
- Comando: `arp -a` / `ip neigh`
- ARP spoofing: vetor comum de ataque.

---

## 6. ICMP (Internet Control Message Protocol)
- Usado para mensagens de controle/erro (ping, time exceeded).
- ICMPv4 e ICMPv6 são distintos.
- Ferramentas: `ping`, `traceroute` (Linux), `tracert` (Windows).
- Configurar filtros de ICMP com cuidado (bloquear tudo pode atrapalhar troubleshooting).

---

## 7. Fragmentação
- IPv4: roteadores e origem podem fragmentar; campos Identification, Flags, Fragment Offset controlam.
- DF (Don't Fragment) flag evita fragmentação.
- IPv6: fragmentação só feita pela origem; roteadores não fragmentam (MTU discovery necessário).

---

## 8. Roteamento
- Roteador decide melhor próximo salto com base em tabela de roteamento.
- Rotas estáticas vs protocolos dinâmicos (OSPF, BGP, RIP, EIGRP).
- Roteamento baseado em prefixos IP (longest prefix match).

Comandos:
- Linux: `ip route`, `route -n`
- Windows: `route print`

---

## 9. NAT (Network Address Translation)
- Mapeia endereços privados para públicos.
- Tipos:
  - Static NAT (1:1)
  - Dynamic NAT (pool)
  - PAT (Port Address Translation / NAT overload)
- Vantagem: economia de IPv4 públicos; desfavorece endereços rastreáveis por origem.
- Impacta protocolos que embutem endereços no payload (SIP, FTP) — usar ALG ou proxy.

---

## 10. DHCP (integração com IP)
- Protocolo de atribuição dinâmica de IP (IPv4/IPv6 DHCPv6).
- Cliente envia DHCPDISCOVER → servidor responde com DHCPOFFER → DHCPREQUEST → DHCPACK.
- Reserva e lease time controlam atribuições.

Comandos/inspeção:
- `dhclient` (Linux), `ipconfig /renew` (Windows)

---

## 11. Segurança relacionada a IP
- Filtrar tráfego (ACLs, firewalls) por IP e porta.
- Proteções:
  - Anti‑spoofing (reverse path filtering)
  - Rate limiting ICMP/UDP
  - Habilitar DHCP snooping, Dynamic ARP Inspection em switches
  - Usar IPsec para criptografia/integração de rede
- Monitoramento: IDS/IPS, NetFlow, tcpdump/wireshark

---

## 12. Ferramentas práticas / comandos úteis

Linux:
```bash
ip addr show            # listar endereços
ip link show            # interfaces
ip route show           # tabela de rotas
ip neigh                # ARP table / neighbors
ping 8.8.8.8
traceroute 8.8.8.8
tcpdump -i eth0 ip
nmap -sS 192.168.1.0/24
```

Windows:
```powershell
ipconfig /all
route print
tracert 8.8.8.8
arp -a
```

Análise avançada:
- Wireshark para captura e inspeção de pacotes
- tcptrace, tshark, ngrep

---

## 13. Exemplos rápidos

Calcular hosts em /27:
- /27 → 32 endereços → 30 hosts úteis.

Exemplo NAT PAT:
- 192.168.1.10:34567 → public_ip:203.0.113.5:40000

IPv6 compactação:
- 2001:0db8:0000:0000:0000:ff00:0042:8329 → 2001:db8::ff00:42:8329

---

## 14. Boas práticas
- Planejar sub‑redes com margem para crescimento.
- Usar documentação de endereçamento (IPAM).
- Preferir /64 para LANs IPv6.
- Habilitar logs e monitoramento de rotas/NAT.
- Segmentar rede com VLANs e firewalls para reduzir superfície de ataque.
- Migrar serviços críticos para IPv6 onde possível.

---

## 15. Referências rápidas
- RFC 791 (IPv4), RFC 8200 (IPv6)
- RFC 826 (ARP), RFC 792 (ICMP)
- Documentação do fabricante (Cisco, Juniper) para configuração prática

---

Arquivo: `ip.md` — localização: 10-redes-internet/03-protocolos.// filepath: e:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\10-redes-internet\03-protocolos\ip.md

# IP — Internet Protocol (Guia Completo)

Resumo: IP é o protocolo de camada de rede responsável por endereçamento lógico e encaminhamento de pacotes entre redes. Cobre IPv4 e IPv6, fragmentação, roteamento, NAT e serviços auxiliares (ARP, ICMP, DHCP).

---

## 1. O que é IP
- Função: endereçar pacotes e encaminhá‑los entre redes (hop‑by‑hop).
- Camada OSI: 3 (Network).
- Dois sabores: IPv4 (mais usado) e IPv6 (substituto, maior espaço de endereçamento).

---

## 2. Estrutura do pacote IP

### IPv4 (resumo do header)
Campos principais:
- Version (4)
- IHL (header length)
- Type of Service / DSCP
- Total Length
- Identification
- Flags (DF/ MF)
- Fragment Offset
- TTL
- Protocol (TCP/UDP/ICMP)
- Header Checksum
- Source IP (32‑bit)
- Destination IP (32‑bit)
- Options (opcional)

Exemplo visual:
- Header típico: 20 bytes (sem opções)
- Payload: TCP/UDP/ICMP data

### IPv6 (resumo)
- Version (6)
- Traffic Class, Flow Label
- Payload Length
- Next Header (equivalente a Protocol)
- Hop Limit (equiv. TTL)
- Source IP (128‑bit)
- Destination IP (128‑bit)
- Extensões opcionais (routing, fragment, auth)

IPv6 simplifica cabeçalho base e desloca funcionalidades para headers de extensão.

---

## 3. Endereçamento IPv4

### Formato
- 32 bits, apresentado em dotted decimal: a.b.c.d

### Tipos
- Unicast, Broadcast (ex.: 255.255.255.255), Multicast (224.0.0.0/4)
- Endereços privados (RFC1918):
  - 10.0.0.0/8
  - 172.16.0.0/12
  - 192.168.0.0/16

### Máscara e CIDR
- Máscara: 255.255.255.0 = /24
- Notação CIDR: 192.168.1.0/24

Exemplo de sub‑rede /26:
- /26 → máscara 255.255.255.192 → 64 endereços → hosts úteis: 62
- Redes em 192.168.1.0/24: 192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26, 192.168.1.192/26

### Broadcast e Network
- Network address: primeiro endereço (todos bits host = 0)
- Broadcast: último endereço (todos bits host = 1)

---

## 4. Endereçamento IPv6

### Formato
- 128 bits, hex, grupos de 16 bits: 2001:0db8:85a3:0000:0000:8a2e:0370:7334
- Compactação: zeros consecutivos → ::

### Tipos
- Global Unicast (routable)
- Link‑local (fe80::/10) — obrigatório em cada interface
- Unique Local (fc00::/7) — similar a RFC1918
- Multicast (ff00::/8)
- Anycast (compartilhado entre nós)

### Subnetting
- Prefixos típicos: /64 para redes LAN (recomendado)
- Autoconfiguração SLAAC (Stateless Address Autoconfiguration)

---

## 5. ARP (Address Resolution Protocol)
- Mapeia IP → MAC na LAN (IPv4).
- Cache ARP evita broadcast contínuo.
- Comando: `arp -a` / `ip neigh`
- ARP spoofing: vetor comum de ataque.

---

## 6. ICMP (Internet Control Message Protocol)
- Usado para mensagens de controle/erro (ping, time exceeded).
- ICMPv4 e ICMPv6 são distintos.
- Ferramentas: `ping`, `traceroute` (Linux), `tracert` (Windows).
- Configurar filtros de ICMP com cuidado (bloquear tudo pode atrapalhar troubleshooting).

---

## 7. Fragmentação
- IPv4: roteadores e origem podem fragmentar; campos Identification, Flags, Fragment Offset controlam.
- DF (Don't Fragment) flag evita fragmentação.
- IPv6: fragmentação só feita pela origem; roteadores não fragmentam (MTU discovery necessário).

---

## 8. Roteamento
- Roteador decide melhor próximo salto com base em tabela de roteamento.
- Rotas estáticas vs protocolos dinâmicos (OSPF, BGP, RIP, EIGRP).
- Roteamento baseado em prefixos IP (longest prefix match).

Comandos:
- Linux: `ip route`, `route -n`
- Windows: `route print`

---

## 9. NAT (Network Address Translation)
- Mapeia endereços privados para públicos.
- Tipos:
  - Static NAT (1:1)
  - Dynamic NAT (pool)
  - PAT (Port Address Translation / NAT overload)
- Vantagem: economia de IPv4 públicos; desfavorece endereços rastreáveis por origem.
- Impacta protocolos que embutem endereços no payload (SIP, FTP) — usar ALG ou proxy.

---

## 10. DHCP (integração com IP)
- Protocolo de atribuição dinâmica de IP (IPv4/IPv6 DHCPv6).
- Cliente envia DHCPDISCOVER → servidor responde com DHCPOFFER → DHCPREQUEST → DHCPACK.
- Reserva e lease time controlam atribuições.

Comandos/inspeção:
- `dhclient` (Linux), `ipconfig /renew` (Windows)

---

## 11. Segurança relacionada a IP
- Filtrar tráfego (ACLs, firewalls) por IP e porta.
- Proteções:
  - Anti‑spoofing (reverse path filtering)
  - Rate limiting ICMP/UDP
  - Habilitar DHCP snooping, Dynamic ARP Inspection em switches
  - Usar IPsec para criptografia/integração de rede
- Monitoramento: IDS/IPS, NetFlow, tcpdump/wireshark

---

## 12. Ferramentas práticas / comandos úteis

Linux:
```bash
ip addr show            # listar endereços
ip link show            # interfaces
ip route show           # tabela de rotas
ip neigh                # ARP table / neighbors
ping 8.8.8.8
traceroute 8.8.8.8
tcpdump -i eth0 ip
nmap -sS 192.168.1.0/24
```

Windows:
```powershell
ipconfig /all
route print
tracert 8.8.8.8
arp -a
```

Análise avançada:
- Wireshark para captura e inspeção de pacotes
- tcptrace, tshark, ngrep

---

## 13. Exemplos rápidos

Calcular hosts em /27:
- /27 → 32 endereços → 30 hosts úteis.

Exemplo NAT PAT:
- 192.168.1.10:34567 → public_ip:203.0.113.5:40000

IPv6 compactação:
- 2001:0db8:0000:0000:0000:ff00:0042:8329 → 2001:db8::ff00:42:8329

---

## 14. Boas práticas
- Planejar sub‑redes com margem para crescimento.
- Usar documentação de endereçamento (IPAM).
- Preferir /64 para LANs IPv6.
- Habilitar logs e monitoramento de rotas/NAT.
- Segmentar rede com VLANs e firewalls para reduzir superfície de ataque.
- Migrar serviços críticos para IPv6 onde possível.

---

## 15. Referências rápidas
- RFC 791 (IPv4), RFC 8200 (IPv6)
- RFC 826 (ARP), RFC 792 (ICMP)
- Documentação do fabricante (Cisco, Juniper) para configuração prática

---

Arquivo: `ip.md` — localização: 10-redes-internet/03-protocolos.