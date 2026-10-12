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

## 🔥 Firewalls

### O que é um Firewall?
Um **firewall** é um dispositivo (hardware ou software) que **monitora, filtra e controla o tráfego de rede** com base em regras de segurança.

### Principais Funções
- Permitir ou bloquear tráfego com base em:
  - Endereço IP
  - Porta
  - Protocolo (TCP, UDP, ICMP)
- Proteger redes contra acessos não autorizados
- Aplicar políticas de segurança

### Tipos de Firewall
- **Firewall de filtragem de pacotes** – regras simples
- **Firewall stateful** – acompanha conexões ativas
- **Firewall de aplicação (Camada 7)** – analisa dados de aplicações (HTTP/HTTPS)
- **Firewall de próxima geração (NGFW)** – inclui IDS/IPS e inspeção profunda

### Casos de Uso Comuns
- Proteção de redes internas
- Controle de tráfego de entrada e saída
- Segurança em ambientes cloud (Security Groups, NACLs)