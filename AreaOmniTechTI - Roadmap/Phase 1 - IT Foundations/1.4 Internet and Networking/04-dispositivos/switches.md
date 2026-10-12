## 🔀 Switches

### O que é um Switch?
Um **switch** é um dispositivo que opera principalmente dentro de uma **rede local (LAN)** e encaminha dados com base em **endereços MAC**.

### Principais Funções
- Conectar múltiplos dispositivos na mesma rede
- Reduzir colisões, enviando dados apenas ao destino correto
- Aprender e armazenar **tabelas de MAC**
- Criar segmentações usando **VLANs**

### Camadas do Modelo OSI
- **Camada 2 (Enlace):** Switching Ethernet tradicional
- **Camada 3 (Rede):** Switches avançados com capacidade de roteamento

### Casos de Uso Comuns
- Redes corporativas
- Data centers
- Conexão de servidores dentro do mesmo rack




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
