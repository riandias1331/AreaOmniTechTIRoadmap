# Network Devices — Routers, Switches, Firewalls

Resumo rápido: dispositivos que conectam e protegem redes. Cada um atua em camadas distintas do modelo OSI e tem responsabilidades específicas.

---

## Switch (Camada 2)
Descrição
- Dispositivo que comuta frames Ethernet dentro da mesma LAN.
- Segmenta domínio de colisão e, via VLANs, segmenta domínios de broadcast.

Funções
- Frame switching
- VLAN segmentation
- MAC learning
- Port security

Protocolos / padrões
- STP / RSTP / MSTP
- LLDP
- LACP

Portas típicas
- Access: Fast Ethernet, Gigabit Ethernet
- Uplink: 10GbE, 40GbE

Use cases
- Rede de escritório
- Data center (leaf-spine)
- Campus network

Exemplos
- Cisco Catalyst 9000
- HPE Aruba 2930F

---

## Router (Camada 3)
Descrição
- Encaminha pacotes entre redes IP, determinando melhores caminhos.

Funções
- Path selection (roteamento)
- Packet forwarding
- Traffic segmentation entre redes/VLANs

Protocolos chave
- OSPF, BGP, RIP, EIGRP

Portas / interfaces típicas
- WAN: Gigabit-Ethernet, SFP
- LAN: Gigabit-Ethernet, 10GbE

Use cases
- Interconectar filiais
- Provedor de acesso à Internet
- Redes corporativas de médio/grande porte

Exemplos
- Cisco ISR 4000 Series
- Juniper MX Series

---

## Firewall (L3–L7)
Descrição
- Controla fluxo de tráfego entre redes baseado em regras de segurança (físico ou virtual).

Funções
- Stateful packet inspection
- NAT (Network Address Translation)
- Application-level filtering
- Intrusion prevention

Recursos adicionais
- VPN termination
- Deep packet inspection
- Políticas por usuário/aplicação

Modelos de implantação
- Perimeter firewall
- Internal segmentation firewall
- Host-based firewall

Use cases
- Proteger perímetro de rede
- Segmentar internamente para reduzir superfície de ataque
- Controle de acesso remoto via VPN

Exemplos
- Palo Alto PA Series
- Fortinet FortiGate
- Cisco ASA Series

---

## Tabela resumo

| Dispositivo | Camada OSI | Função principal |
|---:|:---:|---|
| Switch | 2 | Comutação de frames, VLANs |
| Router | 3 | Roteamento IP, encaminhamento de pacotes |
| Firewall | 3–7 | Filtragem/controle de tráfego, segurança |

---

## Notas práticas
- Switches isolam domínios de colisão; routers isolam domínios de broadcast e roteiam entre redes.
- Firewalls podem atuar em L3 (IP), L4 (porta/protocolo) ou L7 (aplicação) dependendo do tipo.
- Em data centers, arquitetura tipicamente leaf-spine (switches) com roteadores na borda e firewalls em perímetro/segmentação interna.

---

## Recomendações de escolha
- Escritório pequeno: switch gerenciável + roteador integrado + firewall básico.
- Empresa média: switches access/aggregation + roteadores para WAN + firewall UTM.
- Data center / ISP: switches spine/leaf, roteadores de alta capacidade (BGP), firewalls de alto desempenho.

```// filepath: e:\USER\Documents\RIANMG\AreaTI\learn\AreaOmniTechTIRoadmap\AreaOmniTechTI\10-redes-internet\04-dispositivos\network-devices.md

# Network Devices — Routers, Switches, Firewalls

Resumo rápido: dispositivos que conectam e protegem redes. Cada um atua em camadas distintas do modelo OSI e tem responsabilidades específicas.

---

## Switch (Camada 2)
Descrição
- Dispositivo que comuta frames Ethernet dentro da mesma LAN.
- Segmenta domínio de colisão e, via VLANs, segmenta domínios de broadcast.

Funções
- Frame switching
- VLAN segmentation
- MAC learning
- Port security

Protocolos / padrões
- STP / RSTP / MSTP
- LLDP
- LACP

Portas típicas
- Access: Fast Ethernet, Gigabit Ethernet
- Uplink: 10GbE, 40GbE

Use cases
- Rede de escritório
- Data center (leaf-spine)
- Campus network

Exemplos
- Cisco Catalyst 9000
- HPE Aruba 2930F

---

## Router (Camada 3)
Descrição
- Encaminha pacotes entre redes IP, determinando melhores caminhos.

Funções
- Path selection (roteamento)
- Packet forwarding
- Traffic segmentation entre redes/VLANs

Protocolos chave
- OSPF, BGP, RIP, EIGRP

Portas / interfaces típicas
- WAN: Gigabit-Ethernet, SFP
- LAN: Gigabit-Ethernet, 10GbE

Use cases
- Interconectar filiais
- Provedor de acesso à Internet
- Redes corporativas de médio/grande porte

Exemplos
- Cisco ISR 4000 Series
- Juniper MX Series

---

## Firewall (L3–L7)
Descrição
- Controla fluxo de tráfego entre redes baseado em regras de segurança (físico ou virtual).

Funções
- Stateful packet inspection
- NAT (Network Address Translation)
- Application-level filtering
- Intrusion prevention

Recursos adicionais
- VPN termination
- Deep packet inspection
- Políticas por usuário/aplicação

Modelos de implantação
- Perimeter firewall
- Internal segmentation firewall
- Host-based firewall

Use cases
- Proteger perímetro de rede
- Segmentar internamente para reduzir superfície de ataque
- Controle de acesso remoto via VPN

Exemplos
- Palo Alto PA Series
- Fortinet FortiGate
- Cisco ASA Series

---

## Tabela resumo

| Dispositivo | Camada OSI | Função principal |
|---:|:---:|---|
| Switch | 2 | Comutação de frames, VLANs |
| Router | 3 | Roteamento IP, encaminhamento de pacotes |
| Firewall | 3–7 | Filtragem/controle de tráfego, segurança |

---

## Notas práticas
- Switches isolam domínios de colisão; routers isolam domínios de broadcast e roteiam entre redes.
- Firewalls podem atuar em L3 (IP), L4 (porta/protocolo) ou L7 (aplicação) dependendo do tipo.
- Em data centers, arquitetura tipicamente leaf-spine (switches) com roteadores na borda e firewalls em perímetro/segmentação interna.

---

## Recomendações de escolha
- Escritório pequeno: switch gerenciável + roteador integrado + firewall básico.
- Empresa média: switches access/aggregation + roteadores para WAN + firewall UTM.
- Data center / ISP: switches spine/leaf, roteadores de alta capacidade (BGP), firewalls de alto desempenho.
